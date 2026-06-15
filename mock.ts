import type { ChainId, WalletActivity } from "@/types";
import { emptyActivity } from "@/lib/chains/types";
import { bucketTimestamps } from "@/lib/time";

/* ------------------------------------------------------------------ *
 *  MOCK DATA - FOR UI TESTING ONLY.
 *  This is NEVER used unless mock mode is explicitly turned on, in
 *  which case the UI shows a loud red "Mock Mode" banner. Real product
 *  paths never call this.
 * ------------------------------------------------------------------ */

function hash(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h >>> 0;
}
function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function mockActivity(chain: ChainId, address: string): WalletActivity {
  const r = rng(hash(`${chain}:${address.toLowerCase()}`));
  const base = emptyActivity(chain, address);
  const txCount = Math.floor(r() * 400) + 5;

  const now = Date.now();
  const timestamps = Array.from({ length: txCount }, () => now - Math.floor(r() * 200) * 86_400_000);
  const { monthly, weekly, activeDays, first, last } = bucketTimestamps(timestamps);

  const volume = Math.round(r() * 250_000);
  return {
    ...base,
    status: "available",
    note: null,
    txCount,
    totalVolumeUsd: volume,
    gasSpentUsd: Math.round(r() * 1_200),
    totalVolumeNative: null,
    gasSpentNative: null,
    nativeSymbol: "MOCK",
    activeDays,
    firstActivity: first,
    lastActivity: last,
    monthlyActivity: monthly,
    weeklyActivity: weekly,
    uniqueContracts: Math.floor(r() * 30),
    tokensUsed: Math.floor(r() * 18),
    bridgesUsed: Math.floor(r() * 4),
    dappsUsed: Math.floor(r() * 12),
    contracts: [],
    dapps: [],
    transactions: [],
  };
}
