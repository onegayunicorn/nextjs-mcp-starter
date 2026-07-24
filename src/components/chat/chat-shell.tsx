"use client";
import type { McpServerStatus } from "@/types/mcp";
import { MessageList } from "./message-list";
import { Composer } from "./composer";
import { McpStatusBar } from "./mcp-status-bar";

interface Props { initialServers: McpServerStatus[]; }

export function ChatShell({ initialServers }: Props) {
  return (
    <section className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <McpStatusBar servers={initialServers} />
      <div className="flex flex-1 flex-col">
        <MessageList />
        <Composer />
      </div>
    </section>
  );
}
