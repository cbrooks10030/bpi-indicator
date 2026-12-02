import { env } from "../env.ts";
import { createAnthropicProvider } from "./anthropic.ts";
import { createOpenAIProvider } from "./openai.ts";
import type { LLMProvider } from "./types.ts";

export type { LLMProvider } from "./types.ts";

/** Picks the provider named in LLM_PROVIDER. Returns null when disabled or missing a key. */
export function getLLMProvider(): LLMProvider | null {
  switch ((env("LLM_PROVIDER") ?? "none").toLowerCase()) {
    case "openai": {
      const apiKey = env("OPENAI_API_KEY");
      if (!apiKey) return null;
      return createOpenAIProvider({
        apiKey,
        model: env("OPENAI_MODEL") ?? "gpt-4o-mini",
        baseUrl: env("OPENAI_BASE_URL"),
      });
    }
    case "anthropic": {
      const apiKey = env("ANTHROPIC_API_KEY");
      if (!apiKey) return null;
      return createAnthropicProvider({ apiKey, model: env("ANTHROPIC_MODEL") ?? "claude-haiku-4-5" });
    }
    default:
      return null;
  }
}
