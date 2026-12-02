import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { supabaseConfigured, supabaseFetch } from "@/lib/supabase";

export const dynamic = "force-dynamic";

const TOKEN_TTL_MS = 48 * 60 * 60 * 1000;

export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get("token") ?? "";
  const fail = NextResponse.redirect(new URL("/subscribe-error", url), 303);
  if (!/^[a-f0-9]{64}$/.test(token) || !supabaseConfigured()) return fail;

  try {
    const hash = createHash("sha256").update(token).digest("hex");
    const since = new Date(Date.now() - TOKEN_TTL_MS).toISOString();
    const res = await supabaseFetch(
      `subscribers?confirm_token_hash=eq.${hash}&token_created_at=gte.${encodeURIComponent(since)}`,
      {
        method: "PATCH",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify({ confirmed_at: new Date().toISOString(), confirm_token_hash: null }),
      },
    );
    const rows = res.ok ? ((await res.json()) as unknown[]) : [];
    if (rows.length === 0) return fail;
    return NextResponse.redirect(new URL("/subscribed", url), 303);
  } catch (err) {
    console.error("confirm error", err);
    return fail;
  }
}
