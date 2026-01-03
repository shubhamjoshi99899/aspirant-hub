import { ExamCard } from "@/components/ExamCard";
import examsData from "@/data/exams/index.json";
import { Exam, ExamFamily } from "@/lib/types";

const exams = examsData as Exam[];

export const metadata = {
  title: "Government Exams | Discover SSC, UPSC, Banking, Railways",
  description: "Browse government exams with cutoff dates, age limits, and quick links to eligibility, syllabus, and resources."
};

const families: ExamFamily[] = Array.from(new Set(exams.map((exam) => exam.family))) as ExamFamily[];

export default function ExamsPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-8 px-4 pb-16 pt-8">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-700">Exams</p>
        <h1 className="text-3xl font-semibold text-slate-900">All government exams</h1>
        <p className="max-w-3xl text-base text-slate-700">
          Explore SSC, UPSC, Banking, and Railways exams. Each hub includes eligibility, syllabus, pattern,
          resources, FAQs, and community links.
        </p>
      </header>

      {families.map((family) => (
        <section key={family} className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-slate-900">{family} exams</h2>
            <p className="text-sm text-slate-600">Cutoff-based age limits and official links</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {exams
              .filter((exam) => exam.family === family)
              .map((exam) => (
                <ExamCard key={exam.id} exam={exam} />
              ))}
          </div>
        </section>
      ))}
    </main>
  );
}
