import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { answerDoubt } from "@/lib/ai/answerEngine";
import { fileProfileStore } from "@/lib/profile/fileStore";

const COOKIE_NAME = "ahid";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 180; // 180 days

const setAnonCookie = (res: NextResponse, userId: string) => {
  res.cookies.set(COOKIE_NAME, userId, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_MAX_AGE
  });
};

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const examId = searchParams.get("examId") ?? undefined;
  const existing = req.cookies.get(COOKIE_NAME)?.value;
  const userId = existing ?? randomUUID();

  const recentDoubts = await fileProfileStore.listRecentDoubts(userId, examId ?? undefined, 5);
  const res = NextResponse.json({ recentDoubts }, { status: 200 });
  if (!existing) {
    setAnonCookie(res, userId);
  }
  return res;
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { question, examId, topic, provider } =
    (body as { question?: string; examId?: string; topic?: string; provider?: string }) ?? {};

  if (!question || !examId) {
    return NextResponse.json({ error: "question and examId are required." }, { status: 400 });
  }

  const normalizeProvider = (value?: string) => {
    const lower = value?.toLowerCase();
    if (lower === "chatgpt" || lower === "gpt" || lower === "openai") return "openai";
    if (lower === "gemini") return "gemini";
    return undefined;
  };

  const existing = req.cookies.get(COOKIE_NAME)?.value;
  const userId = existing ?? randomUUID();

  const aiResponse = await answerDoubt({
    question,
    examId,
    userId,
    topic,
    provider: normalizeProvider(provider)
  });

  const res = NextResponse.json(aiResponse, { status: 200 });
  if (!existing) {
    setAnonCookie(res, userId);
  }
  return res;
}
