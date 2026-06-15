import type { AddressFamily } from "@/types";

const EVM_RE = /^0x[a-fA-F0-9]{40}$/;
const SOLANA_RE = /^[1-9A-HJ-NP-Za-km-z]{32,44}$/;
const XRPL_RE = /^r[1-9A-HJ-NP-Za-km-z]{24,34}$/;
const STELLAR_RE = /^G[A-Z2-7]{55}$/;

export function detectFamily(address: string): AddressFamily {
  const a = address.trim();
  if (EVM_RE.test(a)) return "evm";
  if (XRPL_RE.test(a)) return "xrpl";
  if (STELLAR_RE.test(a)) return "stellar";
  if (SOLANA_RE.test(a)) return "solana";
  return "unknown";
}

export function parseAddresses(raw: string): { address: string; family: AddressFamily }[] {
  const seen = new Set<string>();
  const out: { address: string; family: AddressFamily }[] = [];
  raw
    .split(/[\s,]+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .forEach((address) => {
      const key = address.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      out.push({ address, family: detectFamily(address) });
    });
  return out;
}
