import { EligibilityResult } from "@/lib/types";

interface ResultCardProps {
  result: EligibilityResult | null;
  explanation: string;
  loading: boolean;
}

export function ResultCard({ result, explanation, loading }: ResultCardProps) {
  if (!result) {
    return null;
  }

  const statusStyles = result.eligible
    ? "text-emerald-700 bg-emerald-50 border-emerald-200"
    : "text-rose-700 bg-rose-50 border-rose-200";

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className={`mb-4 inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles}`}>
        {result.eligible ? "Eligible" : "Not eligible"}
      </div>
      <div className="space-y-1 text-sm text-slate-700">
        {result.examName && (
          <p className="text-base font-semibold text-slate-900">{result.examName}</p>
        )}
        <p className="text-xs text-slate-500">Calculated against official cutoff date.</p>
      </div>
      <div className="mt-4 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
        <div>
          <p className="font-semibold text-slate-900">Your age on cutoff date</p>
          <p>{result.ageText}</p>
        </div>
        <div>
          <p className="font-semibold text-slate-900">Maximum allowed age</p>
          <p>{result.maxAge} years</p>
        </div>
        <div>
          <p className="font-semibold text-slate-900">Cutoff date</p>
          <p>{result.cutoffDate}</p>
        </div>
        {result.category && (
          <div>
            <p className="font-semibold text-slate-900">Category used</p>
            <p>{result.category}</p>
          </div>
        )}
      </div>
      <div className="mt-5 border-t border-slate-200 pt-4 text-sm text-slate-700">
        <p className="font-semibold text-slate-900">Why this result</p>
        <p className="mt-2">
          {loading ? "Calculating..." : explanation || "Enter your details to see a clear answer."}
        </p>
      </div>
    </div>
  );
}
