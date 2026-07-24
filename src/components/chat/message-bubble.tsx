"use client";
import type { ChatMessage } from "@/types/chat";
import { cn, formatTime } from "@/lib/utils";
import { ToolCallView } from "./tool-call-view";

export function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";
  return (
    <div className={cn("flex gap-3", isUser ? "flex-row-reverse" : "flex-row")}>
      <Avatar role={message.role} />
      <div className={cn("flex max-w-[85%] flex-col gap-1", isUser ? "items-end" : "items-start")}>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="font-medium capitalize">{message.role}</span>
          <span>·</span>
          <time>{formatTime(message.createdAt ?? new Date())}</time>
        </div>
        <div className={cn(
          "whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-relaxed",
          isUser ? "bg-primary text-primary-foreground" : "bg-muted text-foreground",
        )}>
          {message.content || <span className="italic text-muted-foreground">...</span>}
        </div>
        {message.toolInvocations && message.toolInvocations.length > 0 && (
          <div className="mt-2 w-full space-y-2">
            {message.toolInvocations.map((t) => <ToolCallView key={t.toolCallId} invocation={t} />)}
          </div>
        )}
      </div>
    </div>
  );
}

function Avatar({ role }: { role: ChatMessage["role"] }) {
  const label = role === "user" ? "You" : role === "assistant" ? "AI" : role === "tool" ? "T" : "S";
  const tone = role === "user" ? "bg-primary text-primary-foreground"
    : role === "assistant" ? "bg-foreground text-background"
    : "bg-muted text-muted-foreground";
  return <div className={cn("flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold", tone)}>{label}</div>;
}
