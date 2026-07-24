"use client";
import { AIProvider } from "./_context/ai-context";
export function Providers({ children }: { children: React.ReactNode }) {
  return <AIProvider>{children}</AIProvider>;
}
