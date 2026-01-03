import { randomUUID } from "crypto";
import Link from "next/link";
import { cookies } from "next/headers";
import ProfileCard from "@/components/ProfileCard";
import { fileProfileStore } from "@/lib/profile/fileStore";
import { SavedDoubt, UserProfile } from "@/lib/profile/types";
import { examRegistry } from "@/lib/exams";

const COOKIE_NAME = "ahid";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 180;

const getOrCreateUserId = () => {
  const store = cookies();
  const existing = store.get(COOKIE_NAME)?.value;
  if (existing) return existing;
  const id = randomUUID();
  store.set(COOKIE_NAME, id, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_MAX_AGE
  });
  return id;
};

const suggestExams = (profile: UserProfile) => {
  const lowerTargets = new Set(profile.targetExams.map((e) => e.toLowerCase()));
  return examRegistry
    .filter((exam) => !lowerTargets.has(exam.id.toLowerCase()) && !lowerTargets.has(exam.slug.toLowerCase()))
    .filter((exam) => exam.status !== "CLOSED")
    .slice(0, 6);
};

const deriveWeakTopics = (profile: UserProfile, doubts: SavedDoubt[]) => {
  const topics = [...(profile.weakTopics ?? [])];
  doubts.forEach((d) => {
    if (d.topic && !topics.includes(d.topic)) {
      topics.push(d.topic);
    }
  });
  return topics;
};

export default async function ProfilePage() {
  const userId = getOrCreateUserId();
  const profile = await fileProfileStore.getOrCreateProfile(userId);
  const recentDoubts = await fileProfileStore.listRecentDoubts(userId, undefined, 10);
  const suggested = suggestExams(profile);
  const weakTopics = deriveWeakTopics(profile, recentDoubts);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-5xl space-y-8">
        <header className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-700">Profile</p>
          <h1 className="text-3xl font-semibold text-slate-900">Your Aspirant Hub</h1>
          <p className="text-sm text-slate-700">
            Manage your anonymous profile, revisit saved doubts, and get quick recommendations tailored to you.
          </p>
        </header>

        <ProfileCard profile={profile} />

        <section className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">Saved doubts</h3>
              <span className="text-xs text-slate-500">Last {recentDoubts.length}</span>
            </div>
            {recentDoubts.length === 0 ? (
              <p className="text-sm text-slate-700">
                You have not saved any doubts yet. Ask questions on any exam page to build your memory.
              </p>
            ) : (
              <ul className="space-y-3">
                {recentDoubts.map((doubt) => (
                  <li key={doubt.id} className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm shadow-sm">
                    <p className="font-semibold text-slate-900">{doubt.question}</p>
                    <p className="mt-1 text-slate-700">{doubt.answer}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.1em] text-slate-500">
                      {doubt.topic && <span className="rounded-full bg-white px-2 py-0.5 text-slate-700">{doubt.topic}</span>}
                      <span>Confidence: {doubt.confidence}</span>
                      <span>{new Date(doubt.ts || Date.now()).toLocaleDateString()}</span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">Suggested exams</h3>
            <p className="text-sm text-slate-700">
              Based on your profile and saved preferences. Add them to your targets to personalize further.
            </p>
            <div className="space-y-3">
              {suggested.map((exam) => (
                <Link
                  key={exam.id}
                  href={`/exams/${exam.slug}/eligibility`}
                  className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <span>{exam.name}</span>
                  <span className="text-xs text-slate-600">{exam.status}</span>
                </Link>
              ))}
              {suggested.length === 0 && (
                <p className="text-sm text-slate-600">No suggestions yet. Add target exams to refine recommendations.</p>
              )}
            </div>

            <div className="rounded-lg border border-slate-100 bg-slate-50 p-3">
              <h4 className="text-sm font-semibold text-slate-900">Weak topics</h4>
              <div className="mt-2 flex flex-wrap gap-2 text-xs">
                {weakTopics.length === 0 ? (
                  <span className="text-slate-600">None logged yet.</span>
                ) : (
                  weakTopics.map((topic) => (
                    <span key={topic} className="rounded-full bg-white px-3 py-1 font-semibold text-slate-800">
                      {topic}
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
