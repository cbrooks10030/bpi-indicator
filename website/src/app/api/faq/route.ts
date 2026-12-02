import { NextResponse } from "next/server";
import { siteConfig } from "@/config";
import { answerQuestion, MAX_QUESTION_LENGTH } from "@/lib/faq-assistant";
import { getLLMProvider } from "@/lib/llm";
import { rateLimitHit } from "@/lib/rate-limit";
import { clientIp, hashIp } from "@/lib/request";

export const dynamic = "force-dynamic";

type FaqResponse = {
  answer: string | null;
  fallback: boolean;
  supportEmail: string;
  remaining?: number;
  error?: string;
};

function reply(body: Omit<FaqResponse, "supportEmail">, status = 200) {
  return NextResponse.json<FaqResponse>({ ...body, supportEmail: siteConfig.supportEmail }, { status });
}

export async function POST(request: Request) {
  let question = "";
  try {
    const body = (await request.json()) as { question?: unknown };
    question = typeof body.question === "string" ? body.question.trim() : "";
  } catch {
    return reply({ answer: null, fallback: true, error: "Invalid request." }, 400);
  }
  if (question.length < 3 || question.length > MAX_QUESTION_LENGTH) {
    return reply(
      { answer: null, fallback: true, error: `Questions must be 3–${MAX_QUESTION_LENGTH} characters.` },
      400,
    );
  }

  const limit = await rateLimitHit(`faq:${hashIp(clientIp(request.headers))}`, siteConfig.faqDailyLimit);
  if (!limit.allowed) {
    return reply(
      { answer: null, fallback: true, remaining: 0, error: "Daily question limit reached." },
      429,
    );
  }

  const provider = getLLMProvider();
  if (!provider) return reply({ answer: null, fallback: true, remaining: limit.remaining });

  try {
    const answer = await answerQuestion(provider, question);
    return reply({ answer, fallback: answer === null, remaining: limit.remaining });
  } catch (err) {
    console.error("faq provider error", err);
    return reply({ answer: null, fallback: true, remaining: limit.remaining });
  }
}
