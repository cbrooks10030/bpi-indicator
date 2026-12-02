import { test } from "node:test";
import assert from "node:assert/strict";
import { memoryHit } from "../src/lib/rate-limit.ts";
import { answerQuestion, NO_ANSWER } from "../src/lib/faq-assistant.ts";
import { getLLMProvider } from "../src/lib/llm/index.ts";
import type { LLMProvider } from "../src/lib/llm/types.ts";

test("allows 20 questions per key per day, blocks the 21st", () => {
  const day = new Date("2026-01-01T12:00:00Z");
  for (let i = 1; i <= 20; i++) assert.equal(memoryHit("ip-a", 20, day).allowed, true);
  assert.equal(memoryHit("ip-a", 20, day).allowed, false);
  assert.equal(memoryHit("ip-b", 20, day).allowed, true);
  assert.equal(memoryHit("ip-a", 20, new Date("2026-01-02T00:00:01Z")).allowed, true);
});

test("NO_ANSWER and empty replies fall back to the support email (null)", async () => {
  const fake = (text: string): LLMProvider => ({ name: "fake", complete: async () => text });
  assert.equal(await answerQuestion(fake(NO_ANSWER), "weather?"), null);
  assert.equal(await answerQuestion(fake(""), "weather?"), null);
  assert.equal(await answerQuestion(fake("Yes, it works on free plans."), "free?"), "Yes, it works on free plans.");
});

test("provider is null when disabled or key missing", () => {
  process.env.LLM_PROVIDER = "none";
  assert.equal(getLLMProvider(), null);
  process.env.LLM_PROVIDER = "openai";
  delete process.env.OPENAI_API_KEY;
  assert.equal(getLLMProvider(), null);
  process.env.OPENAI_API_KEY = "test-key";
  assert.equal(getLLMProvider()?.name, "openai");
});
