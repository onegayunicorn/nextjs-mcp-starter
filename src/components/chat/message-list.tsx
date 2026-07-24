"use client";
import { useEffect, useRef } from "react";
import { useAI } from "@/app/_context/ai-context";
import { MessageBubble } from "./message-bubble";
import { EmptyState } from "./empty-state";

export function MessageList() {
  const { messages, isLoading } = useAI();
  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, isLoading]);
  if (messages.length === 0) return <EmptyState />;
  return (
    <div className="flex-1 space-y-6 overflow-y-auto px-4 py-6 sm:px-8">
      {messages.map((m) => <MessageBubble key={m.id} message={m} />)}
      <div ref={bottomRef} />
    </div>
  );
}
