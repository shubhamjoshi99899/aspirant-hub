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
  title: "Exam resources",
  description: "Official resources and trusted links for government exams."
};

const resourceByFamily: Record<string, { title: string; description: string; url: string }[]> = {
  SSC: [
    {
      title: "SSC official notifications",
      description: "Latest notices, application links, and updates.",
      url: "https://ssc.nic.in/"
    },
    {
      title: "SSC CGL syllabus",
      description: "Official syllabus PDF for quick reference.",
      url: "https://ssc.nic.in/SSCFileServer/PortalManagement/UploadedFiles/Syllabus_CGL.pdf"
    }
  ],
  UPSC: [
    {
      title: "UPSC exam notifications",
      description: "Annual calendar and active notifications.",
      url: "https://upsc.gov.in/"
    },
    {
      title: "UPSC CSE syllabus",
      description: "Official syllabus for Civil Services Examination.",
      url: "https://upsc.gov.in/exams/syllabus-detail"
    }
  ],
  BANKING: [
    {
      title: "IBPS recruitment portal",
      description: "PO and Clerk notifications and previous papers.",
      url: "https://www.ibps.in/"
    },
    {
      title: "SBI careers",
      description: "SBI PO notifications and updates.",
      url: "https://sbi.co.in/web/careers"
    }
  ],
  RAILWAYS: [
    {
      title: "RRB official portal",
      description: "Railways recruitment updates and notifications.",
      url: "https://indianrailways.gov.in"
    },
    {
      title: "Previous papers (Railways)",
      description: "Sample and previous year papers for practice.",
      url: "https://rrbcdg.gov.in/"
    }
  ]
};

export default function ExamResourcesPage({ params }: { params: { examId: string } }) {
  const exam = getExamBySlug(params.examId);
  if (!exam) {
    notFound();
  }

  const links = resourceByFamily[exam.family] ?? [
    { title: "Official website", description: "Visit the conducting body for updates.", url: exam.officialUrl }
  ];

  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 pb-16 pt-8">
      <header className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-700">{exam.family}</p>
        <h1 className="text-3xl font-semibold text-slate-900">{exam.name} resources</h1>
        <p className="max-w-3xl text-base text-slate-700">
          Trusted resources for {exam.name}. These links point to official notifications, syllabi, and past papers.
        </p>
      </header>

      <section className="grid gap-4 md:grid-cols-2">
        {links.map((link) => (
          <div key={link.url} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-900">{link.title}</p>
            <p className="text-sm text-slate-700">{link.description}</p>
            <a
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex text-sm font-semibold text-primary-700 hover:underline"
            >
              Open link
            </a>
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
        <Link href={`/exams/${exam.slug}/faqs`} className="rounded-lg border border-slate-200 bg-white px-4 py-2 font-semibold text-slate-800 hover:border-primary-200">
          FAQs
        </Link>
      </div>
    </main>
  );
}
