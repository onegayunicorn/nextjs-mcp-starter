import type { CoreMessage, ToolInvocation } from "ai";
export type Role = "user" | "assistant" | "system" | "tool";
export interface ChatMessage {
  id: string;
  role: Role;
  content: string;
  toolInvocations?: ToolInvocation[];
  createdAt?: Date;
}
export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  createdAt: Date;
  updatedAt: Date;
}
export type { CoreMessage };
