import { type CoreMessage } from "ai";
import { NextResponse } from "next/server";
import { chatStream } from "@/lib/ai/chat-service";
export const runtime = "nodejs";
export const maxDuration = 120;

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { messages: CoreMessage[]; modelId?: string };
    if (!Array.isArray(body.messages)) {
      return NextResponse.json({ error: "messages required" }, { status: 400 });
    }
    const result = await chatStream({
      messages: body.messages,
      modelId: body.modelId,
      system: "You are a helpful assistant. Use tools when needed and explain results clearly.",
    });
    return result.toDataStreamResponse();
  } catch (err) {
    console.error("[api/chat]", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Internal error" },
      { status: 500 },
    );
  }
}
