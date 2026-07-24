import { NextResponse } from "next/server";
import { getMcpStatus } from "@/lib/mcp/client";
export const runtime = "nodejs";

export async function GET() {
  try {
    const status = await getMcpStatus();
    return NextResponse.json({ servers: status });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : String(err) },
      { status: 500 },
    );
  }
}
