import type { ReactNode } from "react";
import Badge from "./Badge";

type SectionTitleProps = {
  tag?: string;
  title: string;
  description?: string;
  children?: ReactNode;
};

export default function SectionTitle({
  tag,
  title,
  description,
  children,
}: SectionTitleProps) {
  return (
    <div className="section-title">
      {tag && <Badge>{tag}</Badge>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
      {children}
    </div>
  );
}