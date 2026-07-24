"use client";
import { createContext, useContext, useMemo, type ReactNode } from "react";
import { useChat, type UseChatOptions } from "@ai-sdk/react";
import type { ChatMessage } from "@/types/chat";

interface AIContextValue {
  messages: ChatMessage[];
  input: string;
  setInput: (v: string) => void;
  handleSubmit: (e?: React.FormEvent) => void;
  isLoading: boolean;
  stop: () => void;
  reload: () => void;
  error: Error | undefined;
}

const AIContext = createContext<AIContextValue | null>(null);

export function AIProvider({ children, options }: { children: ReactNode; options?: Partial<UseChatOptions> }) {
  const chat = useChat({ api: "/api/chat", streamProtocol: "data", sendExtraMessageFields: true, ...options });
  const value = useMemo<AIContextValue>(() => ({
    messages: chat.messages as ChatMessage[],
    input: chat.input,
    setInput: chat.setInput,
    handleSubmit: chat.handleSubmit,
    isLoading: chat.isLoading,
    stop: chat.stop,
    reload: chat.reload,
    error: chat.error,
  }), [chat]);
  return <AIContext.Provider value={value}>{children}</AIContext.Provider>;
}

export function useAI() {
  const ctx = useContext(AIContext);
  if (!ctx) throw new Error("useAI must be used inside <AIProvider>");
  return ctx;
}
