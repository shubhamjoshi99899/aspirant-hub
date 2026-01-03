import Link from "next/link";
import examsData from "@/data/exams/index.json";
import { Exam } from "@/lib/types";

const exams = examsData as Exam[];
const prompts = [
  "How are you pacing mocks this month?",
  "Share your go-to sources for previous papers.",
  "Any tips for balancing prelims and mains prep?"
];

export const metadata = {
  title: "Community | Read-only discussions by exam",
  description: "Explore exam-wise community threads. Asking questions is coming soon."
};

export default function CommunityPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 pb-16 pt-8">
      <header className="space-y-3">
        <div className="h-1 w-16 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500" />
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-700">Community</p>
        <h1 className="text-3xl font-semibold text-slate-900">Discuss with other aspirants</h1>
        <p className="max-w-3xl text-base text-slate-700">
          Browse exam-wise discussion previews. Posting is coming soon—use this to gauge how others approach timelines and resources.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        {exams.map((exam, index) => (
          <div key={exam.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-xs uppercase tracking-[0.2em] text-primary-700">{exam.family}</p>
            <h2 className="text-lg font-semibold text-slate-900">{exam.name}</h2>
            <p className="mt-2 text-sm text-slate-700">{prompts[index % prompts.length]}</p>
            <div className="mt-3 flex items-center justify-between text-sm">
              <Link href={`/community/${exam.slug}`} className="font-semibold text-primary-700 hover:underline">
                View discussions
              </Link>
              <span className="rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
                Read-only
              </span>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
