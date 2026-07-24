import { McpClient } from "@ai-sdk/mcp";
import { getMcpServers } from "./servers";

const clientCache = new Map<string, McpClient>();

export async function getMcpClient(name: string): Promise<McpClient> {
  const servers = getMcpServers();
  const cfg = servers.find((s) => s.name === name);
  if (!cfg) throw new Error(`Unknown MCP server: ${name}`);
  const cached = clientCache.get(name);
  if (cached) return cached;
  const client = new McpClient({
    name: cfg.name,
    transport: {
      type: "stdio",
      command: cfg.command,
      args: cfg.args,
      env: { ...process.env, ...(cfg.env ?? {}) },
    },
  });
  clientCache.set(name, client);
  return client;
}

export async function loadMcpTools() {
  const servers = getMcpServers();
  const tools: Record<string, ReturnType<McpClient["tool"]>> = {};
  for (const cfg of servers) {
    try {
      const client = await getMcpClient(cfg.name);
      const list = await client.listTools();
      for (const t of list.tools) {
        tools[`${cfg.name}__${t.name}`] = client.tool(t.name);
      }
    } catch (err) {
      console.warn(`[mcp] failed ${cfg.name}:`, err);
    }
  }
  return tools;
}

export async function getMcpStatus() {
  const servers = getMcpServers();
  return Promise.all(servers.map(async (cfg) => {
    try {
      const client = await getMcpClient(cfg.name);
      const list = await client.listTools();
      return { name: cfg.name, status: "connected" as const, tools: list.tools.length };
    } catch (err) {
      return { name: cfg.name, status: "error" as const, tools: 0, error: err instanceof Error ? err.message : String(err) };
    }
  }));
}
