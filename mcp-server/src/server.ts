import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { createMcpExpressApp } from "@modelcontextprotocol/sdk/server/express.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import {
  getAllowedHosts,
  getHost,
  getPort,
  getRateLimitPerMinute,
  getServerName,
} from "./config.js";
import { createRateLimiter } from "./rate-limit.js";
import { skillStore } from "./skill-store.js";
import { registerTools } from "./tools/register-tools.js";

function buildServer(): McpServer {
  const server = new McpServer({ name: getServerName(), version: "0.3.0" });
  registerTools(server);
  return server;
}

const host = getHost();
const app = createMcpExpressApp({ host, allowedHosts: getAllowedHosts() });
app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use("/mcp", createRateLimiter(getRateLimitPerMinute()));

app.post("/mcp", async (req, res) => {
  const server = buildServer();
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  try {
    await server.connect(transport);
    await transport.handleRequest(req, res, req.body);
  } catch (error) {
    console.error("MCP request failed", error instanceof Error ? error.message : "unknown error");
    if (!res.headersSent) {
      res.status(500).json({
        jsonrpc: "2.0",
        error: { code: -32603, message: "Internal server error" },
        id: null,
      });
    }
  } finally {
    await transport.close();
    await server.close();
  }
});

app.get("/mcp", (_req, res) => methodNotAllowed(res));
app.delete("/mcp", (_req, res) => methodNotAllowed(res));

app.get("/health", async (_req, res) => {
  try {
    const skills = await skillStore.listSkills();
    res.json({ status: "ok", server: getServerName(), version: "0.3.0", skillCount: skills.length });
  } catch {
    res.status(503).json({ status: "error", message: "Skill library is unavailable." });
  }
});

const port = getPort();
const listener = app.listen(port, host, () => {
  console.log(`Agentic Engineering Skill Kit MCP listening on ${host}:${port}`);
});

function methodNotAllowed(res: import("express").Response): void {
  res.status(405).set("Allow", "POST").json({
    jsonrpc: "2.0",
    error: { code: -32000, message: "Method not allowed." },
    id: null,
  });
}

function shutdown(): void {
  listener.close(() => process.exit(0));
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
