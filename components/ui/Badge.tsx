import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  variant?: "orange" | "green" | "blue" | "dark";
};

export default function Badge({ children, variant = "orange" }: BadgeProps) {
  return <span className={`ui-badge ui-badge-${variant}`}>{children}</span>;
}