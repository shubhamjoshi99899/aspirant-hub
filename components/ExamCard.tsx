import Link from "next/link";
import { familyColors } from "@/lib/exams";
import { Exam, ExamStatus } from "@/lib/types";

const statusStyles: Record<ExamStatus, string> = {
  OPEN: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  UPCOMING: "bg-amber-100 text-amber-800 border border-amber-200",
  CLOSED: "bg-slate-200 text-slate-700 border border-slate-300"
};

export function ExamCard({ exam }: { exam: Exam }) {
  const accent = familyColors[exam.family] ?? "#0f172a";

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {exam.imageUrl && (
        <div className="h-32 w-full overflow-hidden">
          <img
            src={exam.imageUrl}
            alt={exam.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      )}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: accent }}>
                {exam.family}
              </p>
              <h3 className="text-lg font-semibold text-slate-900">{exam.name}</h3>
              <p className="text-sm text-slate-600">{exam.conductingBody}</p>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[exam.status]}`}>
              {exam.status === "OPEN" ? "Open" : exam.status === "UPCOMING" ? "Upcoming" : "Closed"}
            </span>
          </div>
          <p className="text-sm text-slate-700">
            Cutoff date: <span className="font-semibold">{exam.cutoffDate}</span>. Age limits by
            category are listed below.
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-700">
            <span className="rounded-full bg-slate-50 px-3 py-1">GEN: {exam.ageLimits.GEN}</span>
            <span className="rounded-full bg-slate-50 px-3 py-1">OBC: {exam.ageLimits.OBC}</span>
            <span className="rounded-full bg-slate-50 px-3 py-1">SC: {exam.ageLimits.SC}</span>
            <span className="rounded-full bg-slate-50 px-3 py-1">ST: {exam.ageLimits.ST}</span>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between text-sm text-slate-600">
          <a
            href={exam.officialUrl}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-primary-700 hover:underline"
          >
            Official site
          </a>
          <Link
            href={`/exams/${exam.slug}`}
            className="inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-sm transition"
            style={{ backgroundColor: accent }}
          >
            View exam hub
          </Link>
        </div>
      </div>
    </div>
  );
}
