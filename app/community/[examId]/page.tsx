import Link from "next/link";
import { notFound } from "next/navigation";
import examsData from "@/data/exams/index.json";
import { getExamBySlug } from "@/lib/exams";
import { Exam } from "@/lib/types";

const exams = examsData as Exam[];

export function generateStaticParams() {
  return exams.map((exam) => ({ examId: exam.slug }));
}

export const metadata = {
  title: "Community discussions",
  description: "Read-only community prompts for government exams."
};

const sampleQuestions = [
  {
    title: "What mock frequency works best close to the exam?",
    detail: "Share your weekly schedule and how you review mistakes."
  },
  {
    title: "Best sources for previous year papers?",
    detail: "Looking for authentic links without paywalls."
  },
  {
    title: "How do you manage revision between stages?",
    detail: "Balancing prelims practice with mains-style answers."
  }
];

export default function CommunityExamPage({ params }: { params: { examId: string } }) {
  const exam = getExamBySlug(params.examId);
  if (!exam) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 pb-16 pt-8">
      <header className="space-y-3">
        <div className="h-1 w-16 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500" />
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-700">{exam.family}</p>
        <h1 className="text-3xl font-semibold text-slate-900">{exam.name} community</h1>
        <p className="max-w-3xl text-base text-slate-700">
          Read-only discussion prompts to help you learn from other aspirants. Posting will be added soon.
        </p>
      </header>

      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        {sampleQuestions.map((question) => (
          <div key={question.title} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-900">{question.title}</p>
            <p className="text-sm text-slate-700">{question.detail}</p>
            <button
              type="button"
              className="mt-3 inline-flex cursor-not-allowed rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-500"
              aria-disabled
            >
              Ask a question (coming soon)
            </button>
          </div>
        ))}
      </section>

      <div className="flex flex-wrap gap-3 text-sm">
        <Link href="/community" className="rounded-lg border border-slate-200 bg-white px-4 py-2 font-semibold text-slate-800 hover:border-primary-200">
          Back to community
        </Link>
        <Link href={`/exams/${exam.slug}`} className="rounded-lg border border-slate-200 bg-white px-4 py-2 font-semibold text-slate-800 hover:border-primary-200">
          Exam hub
        </Link>
      </div>
    </main>
  );
}
