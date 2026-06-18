import type { ReactNode } from "react";

export default function GlassCard({ children }: { children: ReactNode }) {
  return <div className="ui-glass-card">{children}</div>;
}