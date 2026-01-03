import Link from "next/link";
import { Exam } from "@/lib/types";

export function CommunityPreview({ exams }: { exams: Exam[] }) {
  const popular = exams.slice(0, 3);
  const prompts = [
    "How are you planning revision for the last month?",
    "Share your trusted sources for previous year papers.",
    "When did you start mocks and how often?"
  ];

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Discuss with other aspirants</h2>
          <p className="text-sm text-slate-600">Read-only community preview. Asking questions coming soon.</p>
        </div>
        <Link
          href="/community"
          className="inline-flex items-center justify-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700"
        >
          View community
        </Link>
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {popular.map((exam, index) => (
          <div
            key={exam.id}
            className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-800"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-primary-700">{exam.family}</p>
            <p className="font-semibold text-slate-900">{exam.name}</p>
            <p className="mt-2 text-slate-700">{prompts[index % prompts.length]}</p>
            <Link
              href={`/community/${exam.slug}`}
              className="mt-3 inline-flex text-sm font-semibold text-primary-700 hover:underline"
            >
              View discussions
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
