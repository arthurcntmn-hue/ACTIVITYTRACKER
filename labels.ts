import type { ChainId, DappCategory } from "@/types";

/* ------------------------------------------------------------------ *
 *  Curated, exact-match contract registry.
 *
 *  We only attach a name/category when the lowercased address matches
 *  a known deployment exactly. This is a fact, not a guess. Anything
 *  not in this map is reported as "Unknown contract" / category Other.
 *  Extend freely; keep entries verifiable.
 * ------------------------------------------------------------------ */

export interface ContractLabel {
  name: string;
  category: DappCategory;
}

// Keys are lowercased addresses. Many of these are multichain canonical deployments.
const GLOBAL: Record<string, ContractLabel> = {
  "0x000000000022d473030f116ddee9f6b43ac78ba3": { name: "Uniswap Permit2", category: "Other" },
  "0x00000000000000adc04c56bf30ac9d3c0aaf14dc": { name: "OpenSea Seaport 1.5", category: "NFT" },
  "0x0000000000000068f116a894984e2db1123eb395": { name: "OpenSea Seaport 1.6", category: "NFT" },
  "0x1111111254eeb25477b68fb85ed929f73a960582": { name: "1inch Router v5", category: "DEX" },
  "0x68b3465833fb72a70ecdf485e0e4c7bd8665fc45": { name: "Uniswap SwapRouter02", category: "DEX" },
  "0x3fc91a3afd70395cd496c647d5a6cc9d4b2b7fad": { name: "Uniswap Universal Router", category: "DEX" },
};

// Chain-specific entries override or extend the global set.
const BY_CHAIN: Partial<Record<ChainId, Record<string, ContractLabel>>> = {
  ethereum: {
    "0x7a250d5630b4cf539739df2c5dacb4c659f2488d": { name: "Uniswap V2 Router", category: "DEX" },
    "0xe592427a0aece92de3edee1f18e0157c05861564": { name: "Uniswap V3 Router", category: "DEX" },
    "0x87870bca3f3fd6335c3f4ce8392d69350b4fa4e2": { name: "Aave V3 Pool", category: "Lending" },
    "0x8731d54e9d02c286767d56ac03e8037c07e01e98": { name: "Stargate Router", category: "Bridge" },
  },
  arbitrum: {
    "0x489ee077994b6658eafa855c308275ead8097c4a": { name: "GMX Vault", category: "Perps" },
  },
};

export function labelFor(chain: ChainId, address: string): ContractLabel | null {
  const a = address.toLowerCase();
  return BY_CHAIN[chain]?.[a] ?? GLOBAL[a] ?? null;
}
