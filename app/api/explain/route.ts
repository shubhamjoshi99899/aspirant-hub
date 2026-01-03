import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai/index.mjs";
import { EligibilityResult } from "@/lib/types";

const buildPrompt = (result: EligibilityResult) => {
  return [
    "You are an assistant that explains age eligibility decisions in simple language.",
    "You are given only the calculated result for a government exam.",
    "Explain the outcome in 2-3 short sentences, using only the provided data.",
    "Mention the age, maximum age, cutoff date, and whether the person is eligible.",
    `Eligibility data: ${JSON.stringify(result)}`
  ].join("\n");
};

const createFallbackExplanation = (result: EligibilityResult) => {
  const status = result.eligible ? "eligible" : "not eligible";
  return `On ${result.cutoffDate}, your age is ${result.ageText}. The maximum age allowed is ${result.maxAge} years for your category, so you are ${status}.`;
};

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const result = (body as { result?: EligibilityResult })?.result;
  if (!result) {
    return NextResponse.json({ error: "Eligibility result is required." }, { status: 400 });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ explanation: createFallbackExplanation(result) });
  }

  try {
    const client = new OpenAI({ apiKey });
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "Explain the eligibility result clearly and briefly." },
        { role: "user", content: buildPrompt(result) }
      ],
      temperature: 0.2,
      max_tokens: 150
    });

    const explanation = completion.choices[0]?.message?.content?.trim() ?? "";
    return NextResponse.json({ explanation: explanation || createFallbackExplanation(result) });
  } catch (error) {
    console.error("AI explanation error", error);
    return NextResponse.json({ explanation: createFallbackExplanation(result) });
  }
}
