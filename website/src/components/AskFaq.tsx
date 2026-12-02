"use client";

import { useState } from "react";

type State =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "answer"; text: string }
  | { kind: "fallback"; email: string; note?: string };

export function AskFaq({ supportEmail }: { supportEmail: string }) {
  const [question, setQuestion] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (question.trim().length < 3) return;
    setState({ kind: "loading" });
    try {
      const res = await fetch("/api/faq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = (await res.json()) as { answer: string | null; supportEmail?: string; error?: string };
      if (data.answer) setState({ kind: "answer", text: data.answer });
      else setState({ kind: "fallback", email: data.supportEmail ?? supportEmail, note: data.error });
    } catch {
      setState({ kind: "fallback", email: supportEmail });
    }
  }

  return (
    <div className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
      <h3 className="text-lg font-bold">Still have a question?</h3>
      <p className="mt-1 text-sm text-muted">Ask our FAQ assistant. It answers from our product knowledge base.</p>
      <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="faq-question" className="sr-only">Your question</label>
        <input
          id="faq-question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          maxLength={300}
          placeholder="e.g. Does it work on the free TradingView plan?"
          className="min-w-0 flex-1 rounded-lg border border-line bg-ink px-4 py-3 text-sm placeholder:text-slate-500"
        />
        <button type="submit" className="btn btn-primary" disabled={state.kind === "loading"}>
          {state.kind === "loading" ? "Thinking…" : "Ask"}
        </button>
      </form>
      <div aria-live="polite" className="mt-4 text-sm">
        {state.kind === "answer" && <p className="rounded-lg bg-surface-2 p-4 leading-relaxed">{state.text}</p>}
        {state.kind === "fallback" && (
          <p className="rounded-lg bg-surface-2 p-4 leading-relaxed text-muted">
            {state.note ? `${state.note} ` : "We couldn't answer that automatically. "}
            Email us at{" "}
            <a className="font-semibold text-text underline" href={`mailto:${state.email}`}>{state.email}</a>{" "}
            and we&apos;ll get back to you.
          </p>
        )}
      </div>
    </div>
  );
}
