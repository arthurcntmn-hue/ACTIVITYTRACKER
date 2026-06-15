/* Server-only env access. Never import this in a client component. */

export function getEnv(name: string): string | null {
  const v = process.env[name];
  return v && v.trim() !== "" ? v.trim() : null;
}

export function hasKey(name: string | null): boolean {
  if (!name) return true; // no key required for this chain
  return getEnv(name) !== null;
}

/** Mock mode is off unless explicitly enabled by env or per-request flag. */
export function envMockMode(): boolean {
  return getEnv("MOCK_MODE") === "true" || getEnv("NEXT_PUBLIC_MOCK_MODE") === "true";
}
