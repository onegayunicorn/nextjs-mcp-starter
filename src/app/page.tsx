import { ChatShell } from "@/components/chat/chat-shell";
import { getMcpStatus } from "@/lib/mcp/client";
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const servers = await getMcpStatus().catch(() => []);
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-8">
      <header className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Chat</h1>
        <p className="mt-1 text-sm text-muted-foreground">Next.js · AI SDK · Model Context Protocol</p>
      </header>
      <ChatShell initialServers={servers} />
    </main>
  );
}
