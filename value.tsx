import { cn } from "@/lib/utils";
import { NA } from "@/lib/format";

/** Renders a value, or a muted "N/A" when it is null/empty. */
export function Value({ children, className }: { children: React.ReactNode; className?: string }) {
  const isNa = children === null || children === undefined || children === NA || children === "";
  return (
    <span className={cn("tabular", isNa && "text-muted-foreground/60", className)}>
      {isNa ? NA : children}
    </span>
  );
}
