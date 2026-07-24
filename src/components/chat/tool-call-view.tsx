"use client";
import { useState } from "react";
import type { ToolInvocation } from "ai";
import { cn } from "@/lib/utils";

export function ToolCallView({ invocation }: { invocation: ToolInvocation }) {
  const [open, setOpen] = useState(true);
  const { toolName, args, result, state } = invocation;
  const isDone = state === "result";
  return (
    <div className={cn("overflow-hidden rounded-xl border text-xs",
      isDone ? "border-border bg-card" : "border-primary/30 bg-primary/5")}>
      <button type="button" onClick={() => setOpen(o => !o)}
        className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left hover:bg-muted/50">
        <span className="flex items-center gap-2">
          <span className={cn("h-1.5 w-1.5 rounded-full", isDone ? "bg-emerald-500" : "animate-pulse bg-amber-500")} />
          <span className="font-medium text-foreground">{isDone ? "Tool used" : "Calling tool..."}</span>
          <code className="rounded bg-muted px-1.5 py-0.5 text-[11px]">{toolName}</code>
        </span>
        <span className="text-muted-foreground">{open ? "-" : "+"}</span>
      </button>
      {open && (
        <div className="space-y-2 border-t border-border px-3 py-2 font-mono text-[11px]">
          <div>
            <div className="mb-1 text-[10px] uppercase tracking-wide text-muted-foreground">Arguments</div>
            <pre className="overflow-x-auto rounded bg-muted/60 p-2">{JSON.stringify(args, null, 2)}</pre>
          </div>
          {isDone && (
            <div>
              <div className="mb-1 text-[10px] uppercase tracking-wide text-muted-foreground">Result</div>
              <pre className="max-h-64 overflow-x-auto rounded bg-emerald-500/5 p-2">
                {typeof result === "string" ? result : JSON.stringify(result, null, 2)}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
