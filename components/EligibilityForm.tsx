"use client";

import { useEffect, useRef, useState } from "react";
import { checkEligibilityForExam } from "@/lib/eligibility";
import { Category, EligibilityResult, Exam } from "@/lib/types";

interface EligibilityFormProps {
  exam: Exam;
  onResult: (result: EligibilityResult, explanation: string) => void;
  onLoadingChange?: (loading: boolean) => void;
  initialDateOfBirth?: string;
  initialCategory?: Category;
  autoCheckOnMount?: boolean;
}

export function EligibilityForm({
  exam,
  onResult,
  onLoadingChange,
  initialDateOfBirth,
  initialCategory,
  autoCheckOnMount
}: EligibilityFormProps) {
  const [dateOfBirth, setDateOfBirth] = useState(initialDateOfBirth ?? "");
  const [category, setCategory] = useState<Category>(initialCategory ?? "GEN");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const autoChecked = useRef(false);

  useEffect(() => {
    if (initialDateOfBirth) {
      setDateOfBirth(initialDateOfBirth);
    }
  }, [initialDateOfBirth]);

  useEffect(() => {
    if (initialCategory) {
      setCategory(initialCategory);
    }
  }, [initialCategory]);

  const buildExplanation = (eligibility: EligibilityResult, selectedCategory: Category) => {
    const status = eligibility.eligible ? "eligible" : "not eligible";
    return `On ${eligibility.cutoffDate}, your age is ${eligibility.ageText}. The maximum age allowed for ${selectedCategory} is ${eligibility.maxAge} years, so you are ${status} for ${exam.name}.`;
  };

  const runCheck = async (dob: string, cat: Category) => {
    setError(null);
    setLoading(true);
    onLoadingChange?.(true);

    try {
      const eligibility = checkEligibilityForExam(dob, cat, exam);
      const explanation = buildExplanation(eligibility, cat);
      onResult(eligibility, explanation);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong.";
      setError(message);
    } finally {
      setLoading(false);
      onLoadingChange?.(false);
    }
  };

  useEffect(() => {
    if (!autoCheckOnMount || autoChecked.current) {
      return;
    }
    if (initialDateOfBirth && initialCategory) {
      autoChecked.current = true;
      runCheck(initialDateOfBirth, initialCategory);
    }
  }, [autoCheckOnMount, initialDateOfBirth, initialCategory]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    runCheck(dateOfBirth, category);
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-900">Check your age eligibility</h2>
      <p className="mt-2 text-sm text-slate-600">
        Enter your details to calculate age as on {exam.cutoffDate}. Your entries stay on this
        device.
      </p>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-800" htmlFor="dob">
            Date of birth
          </label>
          <input
            id="dob"
            type="date"
            required
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-800" htmlFor="category">
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value as Category)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
          >
            <option value="GEN">General (GEN)</option>
            <option value="OBC">Other Backward Classes (OBC)</option>
            <option value="SC">Scheduled Caste (SC)</option>
            <option value="ST">Scheduled Tribe (ST)</option>
          </select>
        </div>
        {error && (
          <div className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
            {error}
          </div>
        )}
        <button
          type="submit"
          className="flex w-full items-center justify-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
          disabled={loading}
        >
          {loading ? "Checking..." : "Check eligibility"}
        </button>
        <p className="text-xs text-slate-500">
          The calculator uses official age limits and cutoff dates. Cross-check with the latest
          notification.
        </p>
      </form>
    </div>
  );
}
