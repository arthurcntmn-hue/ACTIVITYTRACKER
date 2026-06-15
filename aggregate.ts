import type { ActivityPoint, AggregatedActivity, DappInteraction, RawTransaction, WalletActivity } from "@/types";

/** Sum that returns null only when every contribution is null. */
function nullableSum(values: (number | null)[]): number | null {
  const present = values.filter((v): v is number => v !== null);
  return present.length === 0 ? null : present.reduce((a, b) => a + b, 0);
}

function mergePoints(all: ActivityPoint[][]): ActivityPoint[] {
  const map = new Map<string, number>();
  all.flat().forEach((p) => map.set(p.bucket, (map.get(p.bucket) ?? 0) + p.txCount));
  return [...map.entries()].sort((a, b) => a[0].localeCompare(b[0])).map(([bucket, txCount]) => ({ bucket, txCount }));
}

export function aggregate(results: WalletActivity[], isMock: boolean): AggregatedActivity {
  const usable = results.filter((r) => r.status === "available" || r.status === "partial");

  const dappMap = new Map<string, DappInteraction>();
  usable.forEach((r) =>
    r.dapps.forEach((d) => {
      const key = `${d.chain}:${d.address}`;
      const cur = dappMap.get(key);
      if (!cur) dappMap.set(key, { ...d });
      else {
        cur.interactions += d.interactions;
        cur.volumeUsd = nullableSum([cur.volumeUsd, d.volumeUsd]);
        if (d.lastInteraction && (!cur.lastInteraction || d.lastInteraction > cur.lastInteraction)) {
          cur.lastInteraction = d.lastInteraction;
        }
      }
    }),
  );

  const contractKeys = new Set<string>();
  usable.forEach((r) => r.contracts.forEach((c) => contractKeys.add(`${r.chain}:${c.address}`)));

  const transactions: RawTransaction[] = usable
    .flatMap((r) => r.transactions)
    .sort((a, b) => (b.timestamp ?? "").localeCompare(a.timestamp ?? ""))
    .slice(0, 200);

  const activeChains = new Set(usable.filter((r) => (r.txCount ?? 0) > 0).map((r) => r.chain)).size;

  return {
    results,
    totalTransactions: nullableSum(usable.map((r) => r.txCount)),
    totalVolumeUsd: nullableSum(usable.map((r) => r.totalVolumeUsd)),
    totalGasUsd: nullableSum(usable.map((r) => r.gasSpentUsd)),
    activeChains,
    activeDays: nullableSum(usable.map((r) => r.activeDays)),
    uniqueDapps: dappMap.size,
    uniqueContracts: contractKeys.size,
    monthlyActivity: mergePoints(usable.map((r) => r.monthlyActivity)),
    weeklyActivity: mergePoints(usable.map((r) => r.weeklyActivity)),
    dapps: [...dappMap.values()].sort((a, b) => b.interactions - a.interactions),
    transactions,
    isMock,
  };
}
