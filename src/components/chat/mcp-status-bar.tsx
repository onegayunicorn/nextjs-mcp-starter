"use client";
import { useState } from "react";
import type { McpServerStatus } from "@/types/mcp";
import { cn } from "@/lib/utils";

export function McpStatusBar({ servers }: { servers: McpServerStatus[] }) {
  const [open, setOpen] = useState(false);
  if (servers.length === 0) return null;
  const connected = servers.filter(s => s.status === "connected").length;
  const total = servers.reduce((n, s) => n + s.tools, 0);
  return (
    <div className="border-b border-border bg-muted/40 px-4 py-2 text-xs">
      <button type="button" onClick={() => setOpen(o => !o)}
        className="flex w-full items-center justify-between text-muted-foreground hover:text-foreground">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="font-medium">{connected}/{servers.length} MCP servers · {total} tools</span>
        </span>
        <span>{open ? "Hide" : "Details"}</span>
      </button>
      {open && (
        <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
          {servers.map(s => (
            <li key={s.name} className="flex items-center justify-between rounded-lg border border-border bg-card px-3 py-1.5">
              <span className="flex items-center gap-2">
                <span className={cn("h-1.5 w-1.5 rounded-full", s.status === "connected" ? "bg-emerald-500" : "bg-rose-500")} />
                <code>{s.name}</code>
              </span>
              <span className="text-muted-foreground">
                {s.status === "connected" ? `${s.tools} tools` : s.error ?? s.status}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
