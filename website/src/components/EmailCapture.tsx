"use client";

import { useState } from "react";

export function EmailCapture() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<{ kind: "idle" | "loading" | "ok" | "error"; message?: string }>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const company = new FormData(e.currentTarget).get("company");
    setStatus({ kind: "loading" });
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company }),
      });
      const data = (await res.json()) as { ok: boolean; error?: string };
      if (data.ok) {
        setStatus({ kind: "ok", message: "Almost done — check your inbox and click the link to confirm." });
        setEmail("");
      } else setStatus({ kind: "error", message: data.error ?? "Something went wrong." });
    } catch {
      setStatus({ kind: "error", message: "Network error. Please try again." });
    }
  }

  return (
    <section aria-labelledby="updates-title" className="py-20">
      <div className="container-x">
        <div className="rounded-2xl border border-line bg-gradient-to-br from-surface-2 to-surface p-8 sm:p-10 md:flex md:items-center md:justify-between md:gap-10">
          <div className="max-w-md">
            <h2 id="updates-title" className="text-2xl font-extrabold tracking-tight">Get release notes &amp; setup guides</h2>
            <p className="mt-2 text-muted">One email when something new ships. Confirm once, unsubscribe any time.</p>
          </div>
          <form onSubmit={onSubmit} className="mt-6 flex w-full max-w-md flex-col gap-3 sm:flex-row md:mt-0">
            <label htmlFor="email" className="sr-only">Email address</label>
            <input
              id="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="min-w-0 flex-1 rounded-lg border border-line bg-ink px-4 py-3 text-sm placeholder:text-slate-500"
            />
            <div aria-hidden className="absolute -left-[9999px]">
              <label htmlFor="company">Company</label>
              <input id="company" name="company" tabIndex={-1} autoComplete="off" />
            </div>
            <button type="submit" className="btn btn-primary" disabled={status.kind === "loading"}>
              {status.kind === "loading" ? "Sending…" : "Subscribe"}
            </button>
          </form>
        </div>
        <p aria-live="polite" className={`mt-3 text-center text-sm ${status.kind === "error" ? "text-red-300" : "text-muted"}`}>
          {status.message}
        </p>
      </div>
    </section>
  );
}
