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
  title: "Exam FAQs",
  description: "Common questions about government exam eligibility and process."
};

const faqItems = [
  {
    question: "How is age calculated for this exam?",
    answer:
      "Age is calculated on the cutoff date mentioned in the notification. Completed years are compared against the maximum allowed for your category."
  },
  {
    question: "Where do I find the official notification?",
    answer: "Use the official link on this page to read the latest notification and confirm dates."
  },
  {
    question: "Can I save my profile?",
    answer: "Yes. Save your date of birth and category on the homepage to auto-fill calculators on every exam page."
  },
  {
    question: "Will I get reminders?",
    answer: "Reminders and application trackers are planned. For now, use the dates provided to set your own alerts."
  }
];

export default function ExamFaqsPage({ params }: { params: { examId: string } }) {
  const exam = getExamBySlug(params.examId);
  if (!exam) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 pb-16 pt-8">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-700">{exam.family}</p>
        <h1 className="text-3xl font-semibold text-slate-900">{exam.name} FAQs</h1>
        <p className="max-w-3xl text-base text-slate-700">
          Quick answers about eligibility, cutoff dates, and official information for {exam.name}.
        </p>
      </header>

      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        {faqItems.map((faq) => (
          <div key={faq.question} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-900">{faq.question}</p>
            <p className="text-sm text-slate-700">{faq.answer}</p>
          </div>
        ))}
      </section>

      <div className="flex flex-wrap gap-3 text-sm">
        <Link href={`/exams/${exam.slug}`} className="rounded-lg border border-slate-200 bg-white px-4 py-2 font-semibold text-slate-800 hover:border-primary-200">
          Back to exam hub
        </Link>
        <Link href={`/exams/${exam.slug}/eligibility`} className="rounded-lg border border-slate-200 bg-white px-4 py-2 font-semibold text-slate-800 hover:border-primary-200">
          Eligibility
        </Link>
      </div>
    </main>
  );
}
