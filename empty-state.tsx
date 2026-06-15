import { SearchX } from "lucide-react";
import { Card } from "@/components/ui/card";

export function EmptyState({ title, hint }: { title: string; hint?: string }) {
  return (
    <Card className="animate-fade-up">
      <div className="flex flex-col items-center gap-3 px-6 py-16 text-center">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-secondary text-muted-foreground">
          <SearchX className="h-6 w-6" />
        </div>
        <p className="font-medium">{title}</p>
        {hint && <p className="max-w-sm text-sm text-muted-foreground">{hint}</p>}
      </div>
    </Card>
  );
}
