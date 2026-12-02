import type { LLMProvider } from "./types.ts";

/** OpenAI Chat Completions — also works with any OpenAI-compatible API via OPENAI_BASE_URL. */
export function createOpenAIProvider(opts: { apiKey: string; model: string; baseUrl?: string }): LLMProvider {
  const baseUrl = (opts.baseUrl ?? "https://api.openai.com/v1").replace(/\/$/, "");
  return {
    name: "openai",
    async complete({ system, user, maxTokens }) {
      const res = await fetch(`${baseUrl}/chat/completions`, {
        method: "POST",
        headers: { Authorization: `Bearer ${opts.apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model: opts.model,
          max_tokens: maxTokens,
          temperature: 0.2,
          messages: [
            { role: "system", content: system },
            { role: "user", content: user },
          ],
        }),
        signal: AbortSignal.timeout(12000),
      });
      if (!res.ok) throw new Error(`OpenAI error ${res.status}`);
      const data = (await res.json()) as { choices?: { message?: { content?: string } }[] };
      return data.choices?.[0]?.message?.content?.trim() ?? "";
    },
  };
}
