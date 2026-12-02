import { supabaseConfigured, supabaseFetch } from "./supabase.ts";

export type RateLimitResult = { allowed: boolean; remaining: number };

const memory = new Map<string, number>();

export function utcDay(now = new Date()): string {
  return now.toISOString().slice(0, 10);
}

/** In-memory fallback (per server instance) — used only when Supabase is not configured. */
export function memoryHit(key: string, limit: number, now = new Date()): RateLimitResult {
  const k = `${utcDay(now)}:${key}`;
  const count = (memory.get(k) ?? 0) + 1;
  memory.set(k, count);
  if (memory.size > 10_000) {
    const today = utcDay(now);
    for (const existing of memory.keys()) if (!existing.startsWith(today)) memory.delete(existing);
  }
  return { allowed: count <= limit, remaining: Math.max(0, limit - count) };
}

/**
 * Counts one hit for `key` (a hashed IP, optionally prefixed with a bucket name)
 * against a per-UTC-day limit. Uses the atomic `rate_limit_hit` Postgres function
 * so the limit holds across serverless instances.
 */
export async function rateLimitHit(key: string, limit: number): Promise<RateLimitResult> {
  if (!supabaseConfigured()) return memoryHit(key, limit);
  try {
    const res = await supabaseFetch("rpc/rate_limit_hit", {
      method: "POST",
      body: JSON.stringify({ p_key: key }),
    });
    if (!res.ok) throw new Error(`rate_limit_hit failed: ${res.status}`);
    const count = Number(await res.json());
    return { allowed: count <= limit, remaining: Math.max(0, limit - count) };
  } catch (err) {
    console.error(err);
    return memoryHit(key, limit);
  }
}
