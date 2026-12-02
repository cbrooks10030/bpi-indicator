import type { LLMProvider } from "./types.ts";

export function createAnthropicProvider(opts: { apiKey: string; model: string }): LLMProvider {
  return {
    name: "anthropic",
    async complete({ system, user, maxTokens }) {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "x-api-key": opts.apiKey,
          "anthropic-version": "2023-06-01",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: opts.model,
          max_tokens: maxTokens,
          temperature: 0.2,
          system,
          messages: [{ role: "user", content: user }],
        }),
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) throw new Error(`Anthropic error ${res.status}`);
      const data = (await res.json()) as { content?: { type: string; text?: string }[] };
      return (data.content ?? [])
        .filter((block) => block.type === "text")
        .map((block) => block.text ?? "")
        .join("")
        .trim();
    },
  };
}
