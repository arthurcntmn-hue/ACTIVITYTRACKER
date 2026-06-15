"use client";

import * as React from "react";
import type { AddressFamily, AggregatedActivity } from "@/types";
import { parseAddresses } from "@/lib/address";

const LS_ADDR = "wat.addresses";
const LS_MOCK = "wat.mockMode";

interface ActivityContextValue {
  raw: string;
  setRaw: (v: string) => void;
  parsed: { address: string; family: AddressFamily }[];
  data: AggregatedActivity | null;
  loading: boolean;
  error: string | null;
  mockMode: boolean;
  setMockMode: (v: boolean) => void;
  analyze: (raw?: string) => Promise<void>;
}

const Ctx = React.createContext<ActivityContextValue | null>(null);

export function ActivityProvider({ children }: { children: React.ReactNode }) {
  const [raw, setRaw] = React.useState("");
  const [data, setData] = React.useState<AggregatedActivity | null>(null);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [mockMode, setMockModeState] = React.useState(false);

  React.useEffect(() => {
    try {
      const a = window.localStorage.getItem(LS_ADDR);
      if (a) setRaw(a);
      setMockModeState(window.localStorage.getItem(LS_MOCK) === "true");
    } catch {
      /* ignore */
    }
  }, []);

  const parsed = React.useMemo(() => parseAddresses(raw), [raw]);

  const setMockMode = React.useCallback((v: boolean) => {
    setMockModeState(v);
    try {
      window.localStorage.setItem(LS_MOCK, String(v));
    } catch {
      /* ignore */
    }
  }, []);

  const analyze = React.useCallback(
    async (next?: string) => {
      const input = next ?? raw;
      const addrs = parseAddresses(input).map((p) => p.address);
      if (addrs.length === 0) {
        setError("Enter at least one valid wallet address.");
        return;
      }
      setRaw(input);
      try {
        window.localStorage.setItem(LS_ADDR, input);
      } catch {
        /* ignore */
      }
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("/api/activity", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({ addresses: addrs, mock: mockMode }),
        });
        if (!res.ok) {
          const j = await res.json().catch(() => ({}));
          throw new Error(j.error || `Request failed (${res.status})`);
        }
        setData((await res.json()) as AggregatedActivity);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Request failed");
      } finally {
        setLoading(false);
      }
    },
    [raw, mockMode],
  );

  const value: ActivityContextValue = {
    raw,
    setRaw,
    parsed,
    data,
    loading,
    error,
    mockMode,
    setMockMode,
    analyze,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useActivity(): ActivityContextValue {
  const ctx = React.useContext(Ctx);
  if (!ctx) throw new Error("useActivity must be used within ActivityProvider");
  return ctx;
}
