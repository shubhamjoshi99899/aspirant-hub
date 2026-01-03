import Link from "next/link";
import { BlogCard } from "@/components/BlogCard";
import { CommunityPreview } from "@/components/CommunityPreview";
import { EligibilityQuickCheck } from "@/components/EligibilityQuickCheck";
import { ExamCard } from "@/components/ExamCard";
import { StudentProfileForm } from "@/components/StudentProfileForm";
import { blogPosts } from "@/data/blogs/posts";
import examsData from "@/data/exams/index.json";
import { resources } from "@/data/resources";
import { Exam } from "@/lib/types";

const exams = examsData as Exam[];
const popularExams = exams.slice(0, 4);
const featuredResources = resources.slice(0, 4);

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 pb-16">
      <div className="mx-auto max-w-6xl space-y-12 pt-8">
        <section className="grid gap-8 rounded-3xl bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-8 shadow-lg backdrop-blur-sm lg:grid-cols-[1.1fr_0.9fr] border border-blue-100">
          <div className="space-y-5">
            <Link
              href="/ask"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-700 shadow-sm transition hover:-translate-y-0.5 hover:shadow"
            >
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              New: Ask a doubt with AI
            </Link>
            <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">
              Your personal government exam companion
            </h1>
            <p className="max-w-3xl text-lg text-slate-700">
              Ask doubts to a chatGPT-style mentor, discover SSC, UPSC, Banking, and Railways exams,
              and check your eligibility with official cutoff dates.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/ask"
                className="inline-flex items-center justify-center rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
              >
                Ask a doubt now
              </Link>
              <a
                href="#eligibility"
                className="inline-flex items-center justify-center rounded-lg border border-primary-200 bg-primary-50 px-4 py-2 text-sm font-semibold text-primary-700 transition hover:bg-primary-100"
              >
                Check eligibility
              </a>
              <a
                href="/exams"
                className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50"
              >
                Browse exams
              </a>
            </div>
          </div>
          <EligibilityQuickCheck exams={exams} />
        </section>

        <section id="eligibility" className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <StudentProfileForm />
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-slate-900">Why this platform</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li>✔️ Age checks tied to official cutoff dates for every exam.</li>
              <li>✔️ Clear category-wise limits without coaching language.</li>
              <li>✔️ Local profile saves time across eligibility, resources, and community pages.</li>
              <li>✔️ Future-ready for alerts, reminders, and application planning.</li>
            </ul>
            <div className="mt-5 rounded-xl border border-primary-100 bg-primary-50 px-4 py-3 text-sm text-primary-800">
              Coming soon: reminders before deadlines, exam trackers, and collaborative study plans.
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-blue-50 p-6 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Popular exams</h2>
              <p className="text-sm text-slate-600">Start with these SSC, UPSC, Banking, and Railways exams.</p>
            </div>
            <Link
              href="/exams"
              className="inline-flex items-center justify-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700"
            >
              View all exams
            </Link>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {popularExams.map((exam) => (
              <ExamCard key={exam.id} exam={exam} />
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-amber-50 p-6 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Latest guidance articles</h2>
              <p className="text-sm text-slate-600">Short, trusted reads to keep your plan on track.</p>
            </div>
            <Link
              href="/blogs"
              className="inline-flex items-center justify-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700"
            >
              Browse blogs
            </Link>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {blogPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-emerald-50 p-6 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Trusted resources</h2>
              <p className="text-sm text-slate-600">Official links and free materials grouped by exam family.</p>
            </div>
            <Link
              href="/resources"
              className="inline-flex items-center justify-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700"
            >
              View resources
            </Link>
          </div>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {featuredResources.map((resource) => (
              <div key={resource.url} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-primary-700">{resource.examFamily}</p>
                <p className="text-base font-semibold text-slate-900">{resource.title}</p>
                <p className="text-sm text-slate-700">{resource.description}</p>
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex text-sm font-semibold text-primary-700 hover:underline"
                >
                  Open link
                </a>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-indigo-50 p-6 shadow-sm">
          <CommunityPreview exams={exams} />
        </section>
      </div>
    </main>
  );
}
