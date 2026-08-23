import { ReactNode } from "react";

interface SectionBadgeProps {
  children: ReactNode;
}

export default function SectionBadge({
  children,
}: SectionBadgeProps) {
  return (
    <div className="inline-flex items-center rounded-full border bg-background px-4 py-1.5 text-sm font-medium text-muted-foreground">
      {children}
    </div>
  );
}