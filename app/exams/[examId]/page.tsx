import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { AgeTable } from "@/components/AgeTable";
import examsData from "@/data/exams/index.json";
import { familyColors, getExamBySlug, getRelatedExams } from "@/lib/exams";
import { Exam, ExamFamily } from "@/lib/types";

const exams = examsData as Exam[];

type Stage = { title: string; summary: string; tip: string };
type ResourceLink = { title: string; description: string; url: string };

const stageFlows: Record<ExamFamily, Stage[]> = {
  SSC: [
    { title: "Tier I – Screening", summary: "Objective test to shortlist for mains.", tip: "Aim for accuracy first; cutoffs fluctuate." },
    { title: "Tier II – Main exam", summary: "Deeper objective sections + writing for select posts.", tip: "Simulate shifts with timed mocks." },
    { title: "Tier III – Skill/verification", summary: "Data entry or document checks depending on post.", tip: "Keep documents and typing speed ready." }
  ],
  UPSC: [
    { title: "Prelims", summary: "Objective GS + CSAT to filter candidates.", tip: "Master elimination and cutoff awareness." },
    { title: "Mains", summary: "Descriptive papers across GS, Essay, and Optional.", tip: "Build concise answer frameworks." },
    { title: "Personality test", summary: "Interview on awareness, clarity, and judgment.", tip: "Keep a crisp DAF story ready." }
  ],
  BANKING: [
    { title: "Prelims", summary: "Objective speed test with sectional cutoffs.", tip: "Balance speed with minimal errors." },
    { title: "Mains", summary: "Objective + descriptive writing for depth.", tip: "Revise GA weekly; practice letter/essay formats." },
    { title: "Interview", summary: "Role fit and awareness for final selection.", tip: "Link answers to service mindset and reliability." }
  ],
  RAILWAYS: [
    { title: "Stage I CBT", summary: "Objective screening for large pools.", tip: "Keep basics sharp; accuracy beats risky guesses." },
    { title: "Stage II CBT", summary: "Role-specific objective testing.", tip: "Revise technical/role topics early." },
    { title: "Skill/Document checks", summary: "Typing, aptitude, or verification depending on post.", tip: "Maintain certificates; practice typing benchmarks." }
  ]
};

const mistakesByFamily: Record<ExamFamily, string[]> = {
  SSC: [
    "Miscalculating age using exam day instead of cutoff date.",
    "Ignoring post-specific qualifications while applying broadly.",
    "Skipping previous year papers for Tier I/Tier II balance."
  ],
  UPSC: [
    "Treating CSAT lightly until the last month.",
    "Not mapping optional overlap with GS early.",
    "Reading without daily note compression for Mains."
  ],
  BANKING: [
    "Over-prioritizing speed without accuracy tracking.",
    "Not maintaining a weekly GK recap and mock review ritual.",
    "Forgetting descriptive writing templates until late."
  ],
  RAILWAYS: [
    "Missing medical/physical standards for specific posts.",
    "Studying generic syllabus instead of role-wise topics.",
    "Delaying document organization until after CBTs."
  ]
};

const resourcesByFamily: Record<ExamFamily, ResourceLink[]> = {
  SSC: [
    { title: "Official notification", description: "Dates, vacancies, and post-wise instructions.", url: "https://ssc.nic.in/" },
    { title: "Official syllabus PDF", description: "Keep this open while planning mocks.", url: "https://ssc.nic.in/SSCFileServer/PortalManagement/UploadedFiles/Syllabus_CGL.pdf" },
    { title: "SSC calendar", description: "Track tentative dates and overlaps.", url: "https://ssc.nic.in/" }
  ],
  UPSC: [
    { title: "UPSC calendar", description: "Official dates for Prelims, Mains, and interviews.", url: "https://upsc.gov.in/" },
    { title: "CSE syllabus", description: "Detailed GS and optional guidelines.", url: "https://upsc.gov.in/exams/syllabus-detail" },
    { title: "Previous papers", description: "Use for pattern sense before deep prep.", url: "https://upsc.gov.in/examinations/previous-question-papers" }
  ],
  BANKING: [
    { title: "IBPS notifications", description: "PO/Clerk notices and links.", url: "https://www.ibps.in/" },
    { title: "SBI careers", description: "SBI PO/Clerk updates and PDFs.", url: "https://sbi.co.in/web/careers" },
    { title: "IBPS calendar", description: "Tentative dates to plan mocks.", url: "https://www.ibps.in/crp-calendar/" }
  ],
  RAILWAYS: [
    { title: "RRB portal", description: "Centralized recruitment updates.", url: "https://indianrailways.gov.in" },
    { title: "Regional notices", description: "Check your RRB zone for role-wise details.", url: "https://rrbcdg.gov.in/" },
    { title: "Medical standards", description: "Verify eyesight/fitness requirements early.", url: "https://indianrailways.gov.in" }
  ]
};

const defaultFlow: Stage[] = [
  { title: "Eligibility and planning", summary: "Confirm age rules and documents.", tip: "Lock your cutoff date and category relaxations." },
  { title: "Application", summary: "Submit form and fee correctly.", tip: "Double-check category, center, and uploads." },
  { title: "Preparation and mocks", summary: "Syllabus-first prep with timed practice.", tip: "Review every mock; track errors weekly." }
];

const defaultMistakes = [
  "Not aligning preparation with the official cutoff date.",
  "Skipping exam-specific mock reviews until the end.",
  "Ignoring official PDFs and relying only on summaries."
];

const actionSteps = (exam: Exam) => [
  {
    title: "Confirm eligibility",
    description: `Check age on ${exam.cutoffDate} with relaxations.`,
    href: `/exams/${exam.slug}/eligibility`
  },
  {
    title: "Understand exam pattern",
    description: "Know the stages before planning mocks.",
    href: `/exams/${exam.slug}/exam-pattern`
  },
  {
    title: "Review syllabus",
    description: "Map topics to weeks; avoid random practice.",
    href: `/exams/${exam.slug}/syllabus`
  },
  {
    title: "Bookmark official resources",
    description: "Notifications, syllabus PDF, and calendar.",
    href: `/exams/${exam.slug}/resources`
  },
  {
    title: "Join community previews",
    description: "See what others ask before posting opens.",
    href: `/community/${exam.slug}`
  }
];

const examGlance = (exam: Exam, stages: Stage[]) => [
  { label: "Cutoff date for age", value: exam.cutoffDate },
  { label: "Application window", value: exam.status === "OPEN" ? "Open now" : exam.status === "UPCOMING" ? "Upcoming" : "Closed" },
  { label: "Exam family", value: exam.family },
  { label: "Number of stages", value: `${stages.length} stage${stages.length > 1 ? "s" : ""}` }
];

export function generateStaticParams() {
  return exams.map((exam) => ({ examId: exam.slug }));
}

export function generateMetadata({ params }: { params: { examId: string } }): Metadata {
  const exam = getExamBySlug(params.examId);
  if (!exam) {
    return {
      title: "Exam hub",
      description: "Government exam hub with guided eligibility, roadmap, and resources."
    };
  }

  return {
    title: `${exam.name} hub | Eligibility-first roadmap`,
    description: `Personalized guidance for ${exam.name}: eligibility check, current stage, next steps, and trusted resources.`,
    alternates: { canonical: `/exams/${exam.slug}` },
    openGraph: {
      title: `${exam.name} hub`,
      description: `Start here for ${exam.name}: confirm eligibility, see your stage, follow the roadmap, and avoid common mistakes.`,
      type: "article"
    }
  };
}

export default function ExamHubPage({ params }: { params: { examId: string } }) {
  const exam = getExamBySlug(params.examId);

  if (!exam) {
    notFound();
  }

  const accent = familyColors[exam.family] ?? "#0f172a";
  const related = getRelatedExams(exam).slice(0, 3);
  const stageFlow = stageFlows[exam.family] ?? defaultFlow;
  const mistakes = mistakesByFamily[exam.family] ?? defaultMistakes;
  const resources = resourcesByFamily[exam.family] ?? [
    { title: "Official website", description: "Verify every detail against the official notice.", url: exam.officialUrl }
  ];
  const steps = actionSteps(exam);
  const glanceItems = examGlance(exam, stageFlow);

  // Placeholder until profile data is wired.
  const hasProfile = false;
  const eligibilitySummary = hasProfile
    ? "Eligible based on saved profile."
    : "Save your date of birth to check eligibility instantly.";

  return (
    <main className="mx-auto max-w-6xl space-y-12 px-4 pb-16 pt-10">
      <section
        className="overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 via-white to-primary-50 shadow-sm"
        style={{ backgroundImage: exam.imageUrl ? `linear-gradient(120deg, ${accent}15 0%, transparent 40%), url(${exam.imageUrl})` : undefined }}
      >
        <div className="grid items-center gap-8 bg-white/85 p-8 backdrop-blur lg:grid-cols-[1.1fr_0.9fr] lg:p-10">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-700">{exam.family}</p>
            <h1 className="text-3xl font-semibold text-slate-900">{exam.name}</h1>
            <p className="text-base text-slate-800">
              This page helps you understand eligibility, pattern, and preparation — step by step. Conducting body:{" "}
              <span className="font-semibold text-slate-900">{exam.conductingBody}</span>.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-700">
              <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-800">
                Cutoff date: {exam.cutoffDate}
              </span>
              <span
                className="rounded-full px-3 py-1 text-xs font-semibold text-white"
                style={{ backgroundColor: accent }}
              >
                {exam.status === "OPEN" ? "Application open" : exam.status === "UPCOMING" ? "Upcoming" : "Closed/last cycle"}
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/exams/${exam.slug}/eligibility`}
                className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-800"
              >
                Check my eligibility
              </Link>
              <Link
                href={`/exams/${exam.slug}/exam-pattern`}
                className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:border-primary-200"
              >
                Start preparation
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-primary-100 bg-white/90 p-6 shadow-inner backdrop-blur">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-primary-700">Personal check-in</p>
                <p className="text-lg font-semibold text-slate-900">Eligibility snapshot</p>
              </div>
              <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-800">
                As on {exam.cutoffDate}
              </span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-600">You</p>
                <p className="text-base font-semibold text-emerald-700">
                  {hasProfile ? "Eligible" : "Not checked yet"}
                </p>
                <p className="text-sm text-slate-700">
                  {eligibilitySummary}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-600">Age calculation</p>
                <p className="text-base font-semibold text-slate-900">Based on cutoff date</p>
                <p className="text-sm text-slate-700">
                  We calculate age on the official cutoff date with category relaxations applied.
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-700">
              Use this hub as your mentor: confirm eligibility, see where you stand, and follow the guided actions below.
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">Your status for this exam</h2>
            <p className="text-sm text-slate-700">You are currently in the eligibility / planning stage.</p>
          </div>
          <span className="text-sm font-semibold text-primary-700">
            Answered: Am I eligible? What stage am I at?
          </span>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-primary-100 bg-primary-50/60 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-primary-700">Eligibility</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              {hasProfile ? "Eligible (profile saved)" : "Check with your details"}
            </p>
            <p className="text-sm text-slate-700">
              Age is measured on {exam.cutoffDate}. Add DOB + category to lock this in.
            </p>
            <Link href={`/exams/${exam.slug}/eligibility`} className="mt-3 inline-flex text-sm font-semibold text-primary-700 hover:underline">
              Open eligibility
            </Link>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-600">Application</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              {exam.status === "OPEN" ? "Open now" : exam.status === "UPCOMING" ? "Upcoming" : "Closed / next cycle"}
            </p>
            <p className="text-sm text-slate-700">
              Keep documents ready and re-check category/center before submitting.
            </p>
            <a href={exam.officialUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex text-sm font-semibold text-primary-700 hover:underline">
              Official portal
            </a>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_6px_rgba(15,23,42,0.05)]">
            <p className="text-xs uppercase tracking-[0.2em] text-slate-600">Exam stage</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              {stageFlow[0]?.title ?? "Planning"}
            </p>
            <p className="text-sm text-slate-700">
              Focus: {stageFlow[0]?.summary ?? "Confirm basics"} — keep ID proofs and timelines handy.
            </p>
            <span className="mt-3 inline-flex rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">
              Planning stage
            </span>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">What should you do next?</h2>
            <p className="text-sm text-slate-700">Follow this roadmap instead of scrolling endless menus.</p>
          </div>
          <span className="text-xs uppercase tracking-[0.2em] text-primary-700">Actionable steps</span>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {steps.map((step, index) => (
            <Link
              key={step.href}
              href={step.href}
              className="group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-0.5 hover:border-primary-200 hover:bg-white"
            >
              <div className="absolute -left-8 -top-8 h-20 w-20 rotate-12 rounded-full bg-primary-50 group-hover:bg-primary-100" />
              <div className="relative z-10 flex items-start gap-3">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold text-slate-900"
                  style={{ backgroundColor: `${accent}22`, color: accent }}
                >
                  {index + 1}
                </div>
                <div>
                  <p className="text-base font-semibold text-slate-900">{step.title}</p>
                  <p className="text-sm text-slate-700">{step.description}</p>
                  <span className="mt-2 inline-flex text-sm font-semibold text-primary-700 group-hover:underline">
                    Go to {step.title.toLowerCase()}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-2">
            <h2 className="text-xl font-semibold text-slate-900">Exam at a glance</h2>
            <p className="text-sm text-slate-700">Static info stays here; actions stay above.</p>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {glanceItems.map((item) => (
              <div key={item.label} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-600">{item.label}</p>
                <p className="mt-1 text-base font-semibold text-slate-900">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <AgeTable exam={exam} />
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-semibold text-slate-900">Stages & flow</h2>
          <p className="text-sm text-slate-700">
            Visualize the journey so you are never unsure about what comes next.
          </p>
        </div>
        <div className="mt-6 space-y-5">
          {stageFlow.map((stage, index) => (
            <div key={stage.title} className="relative pl-10">
              <div className="absolute left-3 top-0 h-full w-px bg-gradient-to-b from-primary-200 via-slate-200 to-transparent" />
              <div
                className="absolute left-0 top-2 flex h-6 w-6 items-center justify-center rounded-full ring-4 ring-primary-50"
                style={{ backgroundColor: accent, color: "#fff" }}
              >
                {index + 1}
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-600">Stage {index + 1}</p>
                    <p className="text-base font-semibold text-slate-900">{stage.title}</p>
                    <p className="text-sm text-slate-700">{stage.summary}</p>
                  </div>
                  <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-800 shadow-sm">
                    Tip: {stage.tip}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-slate-900">Common mistakes aspirants make</h2>
          <p className="text-sm text-slate-700">Avoid these before you invest time and fees.</p>
          <ul className="mt-4 space-y-3 text-sm text-slate-800">
            {mistakes.map((mistake) => (
              <li key={mistake} className="flex items-start gap-3">
                <span className="mt-0.5 h-2.5 w-2.5 rounded-full" style={{ backgroundColor: accent }} />
                <span>{mistake}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Official & trusted resources</h2>
              <p className="text-sm text-slate-700">Keep it lean — only what you truly need.</p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-800">
              Verify with notification
            </span>
          </div>
          <div className="mt-4 space-y-3">
            {resources.map((link) => (
              <div key={link.url} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">{link.title}</p>
                <p className="text-sm text-slate-700">{link.description}</p>
                <a href={link.url} target="_blank" rel="noreferrer" className="mt-2 inline-flex text-sm font-semibold text-primary-700 hover:underline">
                  Open link
                </a>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-600">
            Always verify with the latest official notification before applying.
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-2">
          <h2 className="text-xl font-semibold text-slate-900">Community preview</h2>
          <p className="text-sm text-slate-700">Recent questions from aspirants — full discussions coming soon.</p>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {["How to pace mocks two months before the exam?", "Which books actually helped you clear basics?", "How do relaxations work if the cutoff date changes?"].map((question) => (
            <div key={question} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-semibold text-slate-900">{question}</p>
              <p className="mt-1 text-xs text-slate-700">Read-only preview</p>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href={`/community/${exam.slug}`}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:border-primary-200"
          >
            Join discussion (coming soon)
          </Link>
          <Link
            href={`/exams/${exam.slug}/faqs`}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:border-primary-200"
          >
            Read FAQs
          </Link>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Related exams</h2>
        <p className="text-sm text-slate-700">Explore other exams from the same family.</p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {related.length > 0 ? (
            related.map((item) => (
              <Link
                key={item.id}
                href={`/exams/${item.slug}`}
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
      </section>
    </main>
  );
}
