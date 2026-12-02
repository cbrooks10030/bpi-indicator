import { createHash, randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { siteConfig } from "@/config";
import { emailConfigured, sendConfirmationEmail } from "@/lib/email";
import { rateLimitHit } from "@/lib/rate-limit";
import { clientIp, hashIp } from "@/lib/request";
import { supabaseConfigured, supabaseFetch } from "@/lib/supabase";

export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SIGNUPS_PER_IP_PER_DAY = 5;

export async function POST(request: Request) {
  let email = "";
  let honeypot = "";
  try {
    const body = (await request.json()) as { email?: unknown; company?: unknown };
    email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    honeypot = typeof body.company === "string" ? body.company : "";
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Bots fill the hidden field; pretend success.
  if (honeypot) return NextResponse.json({ ok: true });
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!supabaseConfigured() || !emailConfigured()) {
    console.error("subscribe: Supabase or email provider env vars are missing");
    return NextResponse.json(
      { ok: false, error: `Signups are temporarily unavailable. Email ${siteConfig.supportEmail}.` },
      { status: 503 },
    );
  }

  const limit = await rateLimitHit(`subscribe:${hashIp(clientIp(request.headers))}`, SIGNUPS_PER_IP_PER_DAY);
  if (!limit.allowed) {
    return NextResponse.json({ ok: false, error: "Too many signups today. Try again tomorrow." }, { status: 429 });
  }

  try {
    const existing = await supabaseFetch(
      `subscribers?email=eq.${encodeURIComponent(email)}&select=confirmed_at`,
    );
    const rows = (await existing.json()) as { confirmed_at: string | null }[];
    // Already confirmed: respond identically so the endpoint doesn't reveal who is subscribed.
    if (rows[0]?.confirmed_at) return NextResponse.json({ ok: true });

    const token = randomBytes(32).toString("hex");
    const upsert = await supabaseFetch("subscribers?on_conflict=email", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify({
        email,
        confirm_token_hash: createHash("sha256").update(token).digest("hex"),
        token_created_at: new Date().toISOString(),
        source: "bpitrades.com",
      }),
    });
    if (!upsert.ok) throw new Error(`Supabase upsert failed: ${upsert.status} ${await upsert.text()}`);

    await sendConfirmationEmail(email, `${siteConfig.domains.main}/api/confirm?token=${token}`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("subscribe error", err);
    return NextResponse.json(
      { ok: false, error: `Something went wrong. Email ${siteConfig.supportEmail}.` },
      { status: 500 },
    );
  }
}
