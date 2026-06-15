import { AlertTriangle } from "lucide-react";

export function MockBanner() {
  return (
    <div className="mb-6 flex items-center gap-3 rounded-lg border border-destructive bg-destructive/15 px-4 py-3 text-sm font-medium text-destructive">
      <AlertTriangle className="h-5 w-5 shrink-0" />
      Mock Mode is ON. Data is not real and is for UI testing only.
    </div>
  );
}
