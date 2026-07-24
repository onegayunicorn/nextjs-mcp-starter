import type { McpServerConfig } from "@/types/mcp";
import { safeParseJson } from "../utils";

const STATIC_SERVERS: McpServerConfig[] = [];

function loadServersFromEnv(): McpServerConfig[] {
  const out: McpServerConfig[] = [];
  for (const [key, value] of Object.entries(process.env)) {
    if (!key.startsWith("MCP_SERVER_") || !value) continue;
    try {
      const parsed = safeParseJson<Partial<McpServerConfig> & { name: string }>(
        value, { name: key.toLowerCase() } as never,
      );
      if (!parsed.command || !Array.isArray(parsed.args)) continue;
      out.push({ name: parsed.name, command: parsed.command, args: parsed.args, env: parsed.env });
    } catch { /* ignore */ }
  }
  return out;
}

export function getMcpServers(): McpServerConfig[] {
  return [...STATIC_SERVERS, ...loadServersFromEnv()];
}
