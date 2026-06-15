import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { NA } from "@/lib/format";

export function Kpi({
  label,
  value,
  icon: Icon,
  accent = "peach",
  index = 0,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  accent?: "peach" | "blue";
  index?: number;
}) {
  const isNa = value === NA;
  return (
    <Card className="animate-fade-up p-5" style={{ animationDelay: `${index * 50}ms` }}>
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
          <p className={cn("tabular text-2xl font-bold tracking-tight", isNa && "text-muted-foreground/60")}>{value}</p>
        </div>
        <div className={cn("grid h-10 w-10 place-items-center rounded-lg", accent === "peach" ? "bg-brand-peach/10 text-brand-peach" : "bg-brand-blue/10 text-brand-blue")}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </Card>
  );
}
