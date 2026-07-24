"use client";
import { useAI } from "@/app/_context/ai-context";

export function Composer() {
  const { input, setInput, handleSubmit, isLoading, stop } = useAI();
  const onKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!input.trim() || isLoading) return;
      handleSubmit();
    }
  };
  return (
    <form onSubmit={handleSubmit} className="border-t border-border bg-card/60 p-4 backdrop-blur sm:p-6">
      <div className="flex items-end gap-2 rounded-2xl border border-border bg-background p-2 focus-within:border-primary/60">
        <textarea value={input} onChange={e => setInput(e.target.value)} onKeyDown={onKey}
          rows={1} placeholder="Send a message... (Enter to send, Shift+Enter for newline)"
          className="max-h-48 min-h-[40px] flex-1 resize-none bg-transparent px-3 py-2 text-sm outline-none" />
        {isLoading ? (
          <button type="button" onClick={stop}
            className="rounded-xl bg-rose-500 px-4 py-2 text-sm font-medium text-white">Stop</button>
        ) : (
          <button type="submit" disabled={!input.trim()}
            className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-40">Send</button>
        )}
      </div>
    </form>
  );
}
