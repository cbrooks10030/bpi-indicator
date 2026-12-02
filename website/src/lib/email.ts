import { env } from "./env.ts";
import { siteConfig } from "../config.ts";

export function emailConfigured(): boolean {
  return Boolean(env("RESEND_API_KEY") && env("EMAIL_FROM"));
}

/** Sends the double opt-in confirmation email through Resend's HTTP API. */
export async function sendConfirmationEmail(to: string, confirmUrl: string): Promise<void> {
  const apiKey = env("RESEND_API_KEY");
  const from = env("EMAIL_FROM");
  if (!apiKey || !from) throw new Error("Email provider is not configured");

  const html = `
    <div style="font-family:system-ui,sans-serif;max-width:480px;margin:auto;color:#0f172a">
      <h2>Confirm your subscription</h2>
      <p>Thanks for signing up for ${siteConfig.brand} updates. Click the button below to confirm your email address.</p>
      <p><a href="${confirmUrl}" style="display:inline-block;background:#2563eb;color:#fff;padding:12px 20px;border-radius:8px;text-decoration:none">Confirm my email</a></p>
      <p style="font-size:13px;color:#475569">If you didn't request this, ignore this email and you won't be subscribed. The link expires in 48 hours.</p>
    </div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `Confirm your ${siteConfig.brand} subscription`,
      html,
      text: `Confirm your ${siteConfig.brand} subscription: ${confirmUrl}\n\nIf you didn't request this, ignore this email.`,
    }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Resend error ${res.status}: ${await res.text()}`);
}
