import type { ActivityPoint } from "@/types";

/** ISO week label, e.g. "2026-W14". */
function weekLabel(d: Date): string {
  const date = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  const dayNum = (date.getUTCDay() + 6) % 7;
  date.setUTCDate(date.getUTCDate() - dayNum + 3);
  const firstThursday = new Date(Date.UTC(date.getUTCFullYear(), 0, 4));
  const week =
    1 +
    Math.round(
      ((date.getTime() - firstThursday.getTime()) / 86_400_000 - 3 + ((firstThursday.getUTCDay() + 6) % 7)) / 7,
    );
  return `${date.getUTCFullYear()}-W${String(week).padStart(2, "0")}`;
}

function monthLabel(d: Date): string {
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}

/** Build monthly + weekly activity points and distinct active-day count. */
export function bucketTimestamps(timestampsMs: number[]): {
  monthly: ActivityPoint[];
  weekly: ActivityPoint[];
  activeDays: number;
  first: string | null;
  last: string | null;
} {
  if (timestampsMs.length === 0) {
    return { monthly: [], weekly: [], activeDays: 0, first: null, last: null };
  }
  const months = new Map<string, number>();
  const weeks = new Map<string, number>();
  const days = new Set<string>();
  let min = Infinity;
  let max = -Infinity;

  for (const ms of timestampsMs) {
    const d = new Date(ms);
    months.set(monthLabel(d), (months.get(monthLabel(d)) ?? 0) + 1);
    weeks.set(weekLabel(d), (weeks.get(weekLabel(d)) ?? 0) + 1);
    days.add(d.toISOString().slice(0, 10));
    if (ms < min) min = ms;
    if (ms > max) max = ms;
  }

  const toPoints = (m: Map<string, number>): ActivityPoint[] =>
    [...m.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([bucket, txCount]) => ({ bucket, txCount }));

  return {
    monthly: toPoints(months),
    weekly: toPoints(weeks),
    activeDays: days.size,
    first: new Date(min).toISOString(),
    last: new Date(max).toISOString(),
  };
}
