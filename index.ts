/* ------------------------------------------------------------------ *
 *  Multi-chain Wallet Activity Tracker - domain types.
 *
 *  Hard rule enforced by these types: any metric that cannot be
 *  fetched is `null`, never a fabricated value. The UI renders `null`
 *  as "N/A" and uses `status` to explain why.
 * ------------------------------------------------------------------ */

export type ChainId =
  | "ethereum"
  | "arbitrum"
  | "base"
  | "optimism"
  | "polygon"
  | "ink"
  | "hyperevm"
  | "hypercore"
  | "solana"
  | "xrpl"
  | "stellar";

/** Address families we can detect from a raw string. */
export type AddressFamily = "evm" | "solana" | "xrpl" | "stellar" | "unknown";

/**
 * Status of a single (wallet, chain) fetch.
 * - available           data was fetched successfully
 * - partial             some fields fetched, others unavailable
 * - api_key_missing     adapter exists but the required API key is absent
 * - not_implemented     adapter not wired yet for this chain
 * - not_applicable      address family does not exist on this chain
 * - error               the upstream call failed
 */
export type ChainStatus =
  | "available"
  | "partial"
  | "api_key_missing"
  | "not_implemented"
  | "not_applicable"
  | "error";

export type DappCategory =
  | "DEX"
  | "Bridge"
  | "Lending"
  | "NFT"
  | "Perps"
  | "Gaming"
  | "Other";

export interface ActivityPoint {
  /** Bucket label, e.g. "2026-04" (month) or "2026-W14" (week). */
  bucket: string;
  txCount: number;
}

export interface ContractInteraction {
  address: string;
  label: string | null; // null -> "Unknown contract" in UI
  interactions: number;
  lastInteraction: string | null; // ISO
}

export interface DappInteraction {
  name: string | null; // null -> show address + "Unknown contract"
  address: string;
  chain: ChainId;
  category: DappCategory;
  interactions: number;
  volumeUsd: number | null;
  lastInteraction: string | null; // ISO
}

export interface RawTransaction {
  hash: string;
  chain: ChainId;
  timestamp: string | null; // ISO
  from: string | null;
  to: string | null;
  value: string | null; // human-readable native amount, e.g. "1.25"
  token: string | null; // symbol if known
  gas: string | null; // native gas cost, human-readable
  contract: string | null; // counterparty contract if any
  method: string | null; // decoded method / function name if available
}

/** The common shape every chain adapter must return. */
export interface WalletActivity {
  chain: ChainId;
  address: string;
  status: ChainStatus;
  /** Human-readable note when status is not "available". */
  note: string | null;
  txCount: number | null;
  totalVolumeUsd: number | null;
  gasSpentUsd: number | null;
  /** Native-denominated figures kept when USD pricing is unavailable. */
  totalVolumeNative: number | null;
  gasSpentNative: number | null;
  nativeSymbol: string | null;
  activeDays: number | null;
  firstActivity: string | null; // ISO
  lastActivity: string | null; // ISO
  monthlyActivity: ActivityPoint[];
  weeklyActivity: ActivityPoint[];
  uniqueContracts: number | null;
  tokensUsed: number | null;
  bridgesUsed: number | null;
  dappsUsed: number | null;
  contracts: ContractInteraction[];
  dapps: DappInteraction[];
  transactions: RawTransaction[];
}

/** Aggregated view across all (wallet, chain) results. */
export interface AggregatedActivity {
  results: WalletActivity[];
  totalTransactions: number | null;
  totalVolumeUsd: number | null;
  totalGasUsd: number | null;
  activeChains: number;
  activeDays: number | null;
  uniqueDapps: number;
  uniqueContracts: number;
  monthlyActivity: ActivityPoint[];
  weeklyActivity: ActivityPoint[];
  dapps: DappInteraction[];
  transactions: RawTransaction[];
  /** True when the payload was produced by the mock generator. */
  isMock: boolean;
}
