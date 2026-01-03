import { Exam } from "@/lib/types";

interface AgeTableProps {
  exam: Exam;
}

const CATEGORY_LABELS: Record<string, string> = {
  GEN: "General (GEN)",
  OBC: "Other Backward Classes (OBC)",
  SC: "Scheduled Caste (SC)",
  ST: "Scheduled Tribe (ST)"
};

export function AgeTable({ exam }: AgeTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
        <h2 className="text-lg font-semibold">Age limits as on {exam.cutoffDate}</h2>
      </div>
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-100 text-slate-600">
          <tr>
            <th className="px-4 py-3 font-medium">Category</th>
            <th className="px-4 py-3 font-medium">Maximum age (years)</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(exam.ageLimits).map(([category, limit]) => (
            <tr key={category} className="border-t border-slate-200">
              <td className="px-4 py-3 font-medium text-slate-800">
                {CATEGORY_LABELS[category] ?? category}
              </td>
              <td className="px-4 py-3 text-slate-700">{limit}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
