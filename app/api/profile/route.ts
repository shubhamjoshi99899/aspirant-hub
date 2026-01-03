import { randomUUID } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { fileProfileStore } from "@/lib/profile/fileStore";
import { UserProfile } from "@/lib/profile/types";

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

const getUserId = (req: NextRequest): string => {
  return req.cookies.get(COOKIE_NAME)?.value ?? randomUUID();
};

export async function GET(req: NextRequest) {
  const userId = getUserId(req);
  const profile = await fileProfileStore.getOrCreateProfile(userId);
  const res = NextResponse.json({ profile }, { status: 200 });
  if (!req.cookies.get(COOKIE_NAME)) {
    setAnonCookie(res, userId);
  }
  return res;
}

export async function POST(req: NextRequest) {
  const userId = getUserId(req);

  let body: Partial<UserProfile> | undefined;
  try {
    body = (await req.json()) as Partial<UserProfile>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const safeUpdate: Partial<UserProfile> = {
    name: body?.name,
    dob: body?.dob,
    category: body?.category,
    gender: body?.gender,
    education: body?.education,
    targetExams: body?.targetExams ?? [],
    preparationStage: body?.preparationStage,
    weakTopics: body?.weakTopics ?? []
  };

  const updated = await fileProfileStore.updateProfile(userId, safeUpdate);

  const res = NextResponse.json({ profile: updated }, { status: 200 });
  if (!req.cookies.get(COOKIE_NAME)) {
    setAnonCookie(res, userId);
  }
  return res;
}
