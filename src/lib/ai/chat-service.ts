import { streamText, type CoreMessage } from "ai";
import { getModel } from "./model";
import { loadMcpTools } from "../mcp/client";

export interface ChatOptions {
  messages: CoreMessage[];
  modelId?: string;
  system?: string;
  onFinish?: (args: { text: string; toolCalls: unknown[]; finishReason: string }) => void;
}

export async function chatStream({ messages, modelId, system, onFinish }: ChatOptions) {
  const model = getModel(modelId);
  const mcpTools = await loadMcpTools();
  const allMessages: CoreMessage[] = [
    ...(system ? [{ role: "system" as const, content: system }] : []),
    ...messages,
  ];
  return streamText({
    model,
    messages: allMessages,
    tools: { ...mcpTools },
    maxSteps: 10,
    onFinish,
  });
}

export async function chatComplete(opts: ChatOptions) {
  const { textResponse } = await chatStream(opts);
  return textResponse;
}
