import type { ChainStatus } from "@/types";

export const NA = "N/A";

export function fmtUsd(v: number | null): string {
  if (v === null || Number.isNaN(v)) return NA;
  if (v >= 1_000_000_000) return `$${(v / 1_000_000_000).toFixed(2)}B`;
  if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(2)}M`;
  if (v >= 1_000) return `$${(v / 1_000).toFixed(1)}K`;
  return `$${v.toFixed(2)}`;
}

export function fmtNumber(v: number | null): string {
  if (v === null || Number.isNaN(v)) return NA;
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(2)}M`;
  if (v >= 1_000) return `${(v / 1_000).toFixed(1)}K`;
  return v.toLocaleString("en-US");
}

export function fmtNative(v: number | null, symbol: string | null): string {
  if (v === null || Number.isNaN(v)) return NA;
  const sym = symbol ? ` ${symbol}` : "";
  if (v >= 1_000) return `${v.toFixed(0)}${sym}`;
  if (v >= 1) return `${v.toFixed(3)}${sym}`;
  return `${v.toPrecision(3)}${sym}`;
}

export function fmtDate(iso: string | null): string {
  if (!iso) return NA;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return NA;
  return d.toISOString().slice(0, 10);
}

export function shorten(value: string | null, chars = 4): string {
  if (!value) return NA;
  if (value.length <= chars * 2 + 2) return value;
  return `${value.slice(0, chars + 2)}...${value.slice(-chars)}`;
}

export const STATUS_LABEL: Record<ChainStatus, string> = {
  available: "Data available",
  partial: "Partial data",
  api_key_missing: "API key missing",
  not_implemented: "Integration not implemented yet",
  not_applicable: "Not applicable for this address",
  error: "Error fetching data",
};

export const STATUS_TONE: Record<ChainStatus, "success" | "blue" | "default" | "outline" | "destructive"> = {
  available: "success",
  partial: "blue",
  api_key_missing: "default",
  not_implemented: "outline",
  not_applicable: "outline",
  error: "destructive",
};
