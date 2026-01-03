"use client";

import { useEffect, useMemo, useState } from "react";
import { checkEligibilityForExam } from "@/lib/eligibility";
import { Category, EligibilityResult, Exam } from "@/lib/types";
import { useStoredProfile } from "@/lib/useStoredProfile";

export function EligibilityQuickCheck({ exams }: { exams: Exam[] }) {
  const { profile, ready } = useStoredProfile();
  const [dateOfBirth, setDateOfBirth] = useState(profile?.dateOfBirth ?? "");
  const [category, setCategory] = useState<Category>(profile?.category ?? "GEN");

  useEffect(() => {
    if (profile) {
      setDateOfBirth(profile.dateOfBirth);
      setCategory(profile.category);
    }
  }, [profile]);

  const results = useMemo(() => {
    if (!dateOfBirth) return [];
    return exams
      .map((exam) => {
        try {
          const result = checkEligibilityForExam(dateOfBirth, category, exam);
          return { exam, result };
        } catch {
          return null;
        }
      })
      .filter(Boolean) as { exam: Exam; result: EligibilityResult }[];
  }, [category, dateOfBirth, exams]);

  const eligible = results.filter((item) => item.result.eligible);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-slate-900">Eligibility summary</h2>
        {profile && ready && <span className="text-xs font-semibold text-emerald-700">Using saved profile</span>}
      </div>
      <form className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="space-y-1">
          <span className="text-sm font-medium text-slate-800">Date of birth</span>
          <input
            type="date"
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
          />
        </label>
        <label className="space-y-1">
          <span className="text-sm font-medium text-slate-800">Category</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
          >
            <option value="GEN">General (GEN)</option>
            <option value="OBC">Other Backward Classes (OBC)</option>
            <option value="SC">Scheduled Caste (SC)</option>
            <option value="ST">Scheduled Tribe (ST)</option>
          </select>
        </label>
      </form>
      <div className="mt-4 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 text-sm text-slate-700">
        {dateOfBirth ? (
          eligible.length > 0 ? (
            <div className="space-y-2">
              <p className="font-semibold text-slate-900">
                You are within the age limit for {eligible.length} exam{eligible.length > 1 ? "s" : ""}.
              </p>
              <ul className="list-disc space-y-1 pl-4">
                {eligible.slice(0, 4).map(({ exam, result }) => (
                  <li key={exam.id}>
                    {exam.name}: age {result.ageText} vs max {result.maxAge} ({category})
                  </li>
                ))}
              </ul>
              {eligible.length === 0 && <p>No exams match these details right now.</p>}
              <p className="text-xs text-slate-500">
                Results update instantly as you change your details. Save your profile to reuse it across pages.
              </p>
            </div>
          ) : (
            <p>No exams match these details right now. Try another category if applicable.</p>
          )
        ) : (
          <p>Enter your details to see which exams you are eligible for today.</p>
        )}
      </div>
    </div>
  );
}
