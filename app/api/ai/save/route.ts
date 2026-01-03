import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { AIResponse } from "@/lib/ai/types";
import { fileProfileStore } from "@/lib/profile/fileStore";
import { SavedDoubt } from "@/lib/profile/types";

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

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { examId, aiResponse, question, topic } =
    (body as { examId?: string; aiResponse?: AIResponse; question?: string; topic?: string }) ?? {};

  if (!examId || !question || !aiResponse) {
    return NextResponse.json({ error: "examId, question, and aiResponse are required." }, { status: 400 });
  }

  const existing = req.cookies.get(COOKIE_NAME)?.value;
  const userId = existing ?? randomUUID();

  const savedDoubt: SavedDoubt = {
    id: randomUUID(),
    examId,
    question,
    answer: aiResponse.answer,
    topic: topic ?? aiResponse.tags?.[0],
    tags: aiResponse.tags ?? [],
    sources: aiResponse.sources ?? [],
    confidence: aiResponse.confidence ?? "low",
    ts: Date.now(),
    helpful: false
  };

  await fileProfileStore.addDoubt(userId, savedDoubt);
  const recentDoubts = await fileProfileStore.listRecentDoubts(userId, examId, 5);

  const res = NextResponse.json({ recentDoubts }, { status: 200 });
  if (!existing) {
    setAnonCookie(res, userId);
  }
  return res;
}
