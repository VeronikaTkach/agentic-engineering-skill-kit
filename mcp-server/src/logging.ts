import { getLogLevel } from "./config.js";

interface IToolLogFields {
  durationMs: number;
  success: boolean;
  [key: string]: unknown;
}

export function logToolCall(tool: string, fields: IToolLogFields): void {
  if (getLogLevel() === "silent") return;
  console.log(
    JSON.stringify({
      type: "tool_call",
      tool,
      timestamp: new Date().toISOString(),
      ...fields,
    }),
  );
}
