export function EmptyState() {
  const ideas = [
    "List files in the sandbox directory",
    "Search the web for latest AI news",
    "Summarise GitHub issues",
    "Query the database for top users",
  ];
  return (
    <div className="w-full max-w-xl p-8 text-center">
      <h2 className="text-xl font-semibold">Start a conversation</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        The assistant can use tools from any connected MCP server.
      </p>
      <ul className="mt-6 grid gap-2 text-left text-sm sm:grid-cols-2">
        {ideas.map(t => (
          <li key={t} className="rounded-xl border border-border bg-card px-4 py-3 text-muted-foreground">{t}</li>
        ))}
      </ul>
    </div>
  );
}
