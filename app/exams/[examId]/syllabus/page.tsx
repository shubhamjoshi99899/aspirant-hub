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
  title: "Exam syllabus",
  description: "Syllabus overview for government exams."
};

const syllabusByFamily: Record<string, string[]> = {
  SSC: ["General Intelligence & Reasoning", "Quantitative Aptitude", "English Comprehension", "General Awareness"],
  UPSC: ["General Studies (I-IV)", "Essay", "Optional subject papers", "CSAT"],
  BANKING: ["Quantitative Aptitude", "Reasoning Ability", "English Language", "General/Banking Awareness"],
  RAILWAYS: ["Mathematics", "General Intelligence & Reasoning", "General Awareness", "General Science"]
};

export default function ExamSyllabusPage({ params }: { params: { examId: string } }) {
  const exam = getExamBySlug(params.examId);
  if (!exam) {
    notFound();
  }

  const topics = syllabusByFamily[exam.family] ?? ["Check the official notification for syllabus details."];

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 pb-16 pt-8">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-700">{exam.family}</p>
        <h1 className="text-3xl font-semibold text-slate-900">{exam.name} syllabus</h1>
        <p className="max-w-3xl text-base text-slate-700">
          High-level syllabus areas for {exam.name}. Always cross-check with the latest official PDF before preparing.
        </p>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Key topics</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-700">
          {topics.map((topic) => (
            <li key={topic}>{topic}</li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-slate-700">
          Official syllabus:{" "}
          <a href={exam.officialUrl} target="_blank" rel="noreferrer" className="font-semibold text-primary-700 hover:underline">
            Visit official site
          </a>
        </p>
      </section>

      <div className="flex flex-wrap gap-3 text-sm">
        <Link href={`/exams/${exam.slug}`} className="rounded-lg border border-slate-200 bg-white px-4 py-2 font-semibold text-slate-800 hover:border-primary-200">
          Back to exam hub
        </Link>
        <Link href={`/exams/${exam.slug}/eligibility`} className="rounded-lg border border-slate-200 bg-white px-4 py-2 font-semibold text-slate-800 hover:border-primary-200">
          Eligibility
        </Link>
        <Link href={`/exams/${exam.slug}/exam-pattern`} className="rounded-lg border border-slate-200 bg-white px-4 py-2 font-semibold text-slate-800 hover:border-primary-200">
          Exam pattern
        </Link>
      </div>
    </main>
  );
}
