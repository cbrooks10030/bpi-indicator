import { createHash } from "node:crypto";
import { env } from "./env.ts";

export function clientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return headers.get("x-real-ip")?.trim() || "unknown";
}

/** IPs are never stored in plain text — only a salted SHA-256 hash. */
export function hashIp(ip: string): string {
  return createHash("sha256")
    .update(`${env("IP_HASH_SALT") ?? "bpi-dev-salt"}:${ip}`)
    .digest("hex");
}
