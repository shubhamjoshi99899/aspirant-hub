import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AgeTable } from "@/components/AgeTable";
import { AspirantChat } from "@/components/AspirantChat";
import { ExamEligibilityExperience } from "@/components/ExamEligibilityExperience";
import { examRegistry, familyColors, getExamBySlug, getRelatedExams } from "@/lib/exams";
import { ExamStatus } from "@/lib/types";

const statusStyles: Record<ExamStatus, string> = {
  OPEN: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  UPCOMING: "bg-amber-100 text-amber-800 border border-amber-200",
  CLOSED: "bg-slate-200 text-slate-700 border border-slate-300"
};

const StatusBadge = ({ status }: { status: ExamStatus }) => (
  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status]}`}>
    {status === "OPEN" ? "Open now" : status === "UPCOMING" ? "Upcoming" : "Closed"}
  </span>
);

export function generateStaticParams() {
  return examRegistry.map((exam) => ({ examId: exam.slug }));
}

export function generateMetadata({ params }: { params: { examId: string } }): Metadata {
  const exam = getExamBySlug(params.examId);
  if (!exam) {
    return {
      title: "Exam eligibility",
      description: "Check age eligibility for government exams."
    };
  }

  return {
    title: `${exam.name} age eligibility | Cutoff ${exam.cutoffDate}`,
    description: `Check ${exam.name} age eligibility by category. Calculate your age as on ${exam.cutoffDate} with clear limits.`,
    alternates: {
      canonical: `/exams/${exam.slug}/eligibility`
    },
    openGraph: {
      title: `${exam.name} eligibility`,
      description: `Age rules, cutoff date, and calculator for ${exam.name}.`,
      type: "article"
    }
  };
}

export default function ExamEligibilityPage({ params }: { params: { examId: string } }) {
  const exam = getExamBySlug(params.examId);

  if (!exam) {
    notFound();
  }

  const accent = familyColors[exam.family] ?? "#0f172a";
  const related = getRelatedExams(exam).slice(0, 3);

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-12">
      <div className="mx-auto max-w-5xl space-y-10">
        <header className="space-y-3">
          <div className="h-1 w-16 rounded-full" style={{ backgroundColor: accent }} />
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-700">
            {exam.family}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
              {exam.name} eligibility
            </h1>
            <StatusBadge status={exam.status} />
          </div>
          <p className="max-w-3xl text-base text-slate-700">
            Check whether you meet the age criteria for {exam.name} as on {exam.cutoffDate}. This
            page is server-rendered for fast loading and includes the calculator, age table, and
            links to related exams.
          </p>
          {exam.imageUrl && (
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              <img
                src={exam.imageUrl}
                alt={exam.name}
                className="h-48 w-full object-cover"
                loading="lazy"
              />
            </div>
          )}
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <ExamEligibilityExperience exam={exam} />
          <div className="space-y-4">
            <AgeTable exam={exam} />
            <div className="rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-700 shadow-sm">
              <h2 className="text-base font-semibold text-slate-900">How we calculate</h2>
              <p className="mt-2">
                Your age is calculated on the official cutoff date {exam.cutoffDate}. If your age in
                years is less than the maximum for your category, you are eligible. If it is equal,
                you must not exceed the limit in months.
              </p>
              <p className="mt-2">
                Conducting body: {exam.conductingBody}. Official link:{" "}
                <a
                  className="font-semibold text-primary-700 hover:underline"
                  href={exam.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Visit site
                </a>
              </p>
              {exam.note && (
                <p className="mt-2 text-xs text-slate-500">
                  Note: {exam.note}
                </p>
              )}
            </div>
            <AspirantChat examId={exam.id} />
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Related exams</h2>
          <p className="text-sm text-slate-700">
            Explore other {exam.family} exams with similar preparation and timelines.
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {related.length > 0 ? (
              related.map((item) => (
                <Link
                  key={item.id}
                  href={`/exams/${item.slug}/eligibility`}
                  className="rounded-lg border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                  <p className="text-xs text-slate-600">Cutoff: {item.cutoffDate}</p>
                </Link>
              ))
            ) : (
              <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-700">
                More exams from this family will appear here.
              </div>
            )}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700"
            >
              Back to all exams
            </Link>
            <a
              href={exam.officialUrl}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-primary-700 hover:underline"
            >
              View official site
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
