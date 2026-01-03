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
  title: "Exam pattern",
  description: "Exam pattern overview for government exams."
};

const patternsByFamily: Record<string, { stage: string; details: string }[]> = {
  SSC: [
    { stage: "Tier I", details: "Objective test covering Reasoning, Quant, English, General Awareness." },
    { stage: "Tier II", details: "Objective test with sectional timing; includes Mathematics and English." }
  ],
  UPSC: [
    { stage: "Prelims", details: "Objective GS + CSAT; CSAT qualifying." },
    { stage: "Mains", details: "Descriptive papers including Essay, GS I-IV, Optional." },
    { stage: "Interview", details: "Personality test." }
  ],
  BANKING: [
    { stage: "Prelims", details: "Objective paper with Reasoning, Quant, English." },
    { stage: "Mains", details: "Objective sections + descriptive writing depending on exam." },
    { stage: "Interview", details: "For PO; not for Clerk." }
  ],
  RAILWAYS: [
    { stage: "CBT 1", details: "Objective paper with Reasoning, Maths, GK/Science (qualifying for next stage)." },
    { stage: "CBT 2/Skill/Physical", details: "Varies by post; includes typing or PET where applicable." }
  ]
};

export default function ExamPatternPage({ params }: { params: { examId: string } }) {
  const exam = getExamBySlug(params.examId);
  if (!exam) {
    notFound();
  }

  const stages = patternsByFamily[exam.family] ?? [
    { stage: "Pattern", details: "Refer to the official notification for detailed pattern." }
  ];

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 pb-16 pt-8">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-700">{exam.family}</p>
        <h1 className="text-3xl font-semibold text-slate-900">{exam.name} exam pattern</h1>
        <p className="max-w-3xl text-base text-slate-700">
          Understand the stages for {exam.name}. This summary keeps you aware of what to expect before diving into preparation.
        </p>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Stages</h2>
        <div className="mt-4 space-y-3">
          {stages.map((stage) => (
            <div key={stage.stage} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-900">{stage.stage}</p>
              <p className="text-sm text-slate-700">{stage.details}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm text-slate-700">
          Official pattern:{" "}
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
        <Link href={`/exams/${exam.slug}/syllabus`} className="rounded-lg border border-slate-200 bg-white px-4 py-2 font-semibold text-slate-800 hover:border-primary-200">
          Syllabus
        </Link>
      </div>
    </main>
  );
}
