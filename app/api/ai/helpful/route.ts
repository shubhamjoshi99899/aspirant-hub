import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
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

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { doubtId, helpful } = (body as { doubtId?: string; helpful?: boolean }) ?? {};
  if (!doubtId) {
    return NextResponse.json({ error: "doubtId is required." }, { status: 400 });
  }

  const existing = req.cookies.get(COOKIE_NAME)?.value;
  const userId = existing ?? randomUUID();

  const updated = await fileProfileStore.markHelpful(userId, doubtId, Boolean(helpful));
  if (!updated) {
    return NextResponse.json({ error: "Doubt not found." }, { status: 404 });
  }

  const recentDoubts = await fileProfileStore.listRecentDoubts(userId, undefined, 5);

  const res = NextResponse.json({ updated, recentDoubts }, { status: 200 });
  if (!existing) {
    setAnonCookie(res, userId);
  }
  return res;
}
