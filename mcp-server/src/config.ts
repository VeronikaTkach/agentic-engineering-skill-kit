export function getPort(): number {
  const parsed = Number.parseInt(process.env.PORT ?? "", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 3001;
}

export function getHost(): string {
  return process.env.HOST ?? "0.0.0.0";
}

export function getServerName(): string {
  return process.env.MCP_SERVER_NAME ?? "agentic-engineering-skill-kit";
}

export function getLogLevel(): string {
  return process.env.MCP_LOG_LEVEL ?? "info";
}

export function getRateLimitPerMinute(): number {
  const parsed = Number.parseInt(process.env.RATE_LIMIT_REQUESTS_PER_MINUTE ?? "", 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 60;
}

export function getAllowedHosts(): string[] | undefined {
  const configured = (process.env.ALLOWED_HOSTS ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean);
  const renderHost = process.env.RENDER_EXTERNAL_HOSTNAME?.trim();
  const hosts = [...configured, ...(renderHost ? [renderHost] : [])];
  return hosts.length > 0 ? [...new Set(hosts)] : undefined;
}
