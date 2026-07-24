export interface McpServerConfig {
  name: string;
  command: string;
  args: string[];
  env?: Record<string, string>;
}
export interface McpServerStatus {
  name: string;
  status: "connected" | "disconnected" | "error";
  tools: number;
  error?: string;
}
