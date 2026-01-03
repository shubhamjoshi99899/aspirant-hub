"use client";

import { useEffect, useState } from "react";
import { Category, StudentProfile } from "@/lib/types";
import { useStoredProfile } from "@/lib/useStoredProfile";

interface StudentProfileFormProps {
  initialProfile?: StudentProfile | null;
  onSave?: (profile: StudentProfile) => void;
  onClear?: () => void;
}

export function StudentProfileForm({ initialProfile, onSave, onClear }: StudentProfileFormProps) {
  const { profile: storedProfile, saveProfile, clearProfile } = useStoredProfile();
  const activeProfile = initialProfile ?? storedProfile ?? null;

  const [dateOfBirth, setDateOfBirth] = useState(activeProfile?.dateOfBirth ?? "");
  const [category, setCategory] = useState<Category>(activeProfile?.category ?? "GEN");
  const [gender, setGender] = useState<StudentProfile["gender"]>(activeProfile?.gender);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (activeProfile) {
      setDateOfBirth(activeProfile.dateOfBirth);
      setCategory(activeProfile.category);
      setGender(activeProfile.gender);
    }
  }, [activeProfile]);

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    const profile: StudentProfile = { dateOfBirth, category, gender };
    if (onSave) {
      onSave(profile);
    } else {
      saveProfile(profile);
    }
    setMessage("Profile saved locally for quick checks.");
    setTimeout(() => setMessage(null), 3000);
  };

  const handleClear = () => {
    if (onClear) {
      onClear();
    } else {
      clearProfile();
    }
    setMessage("Profile cleared.");
    setTimeout(() => setMessage(null), 2000);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-700">Profile</p>
          <h2 className="text-xl font-semibold text-slate-900">Your details (kept on this device)</h2>
          <p className="text-sm text-slate-600">
            We use this to auto-check your eligibility across exams. No login required.
          </p>
        </div>
        <button
          type="button"
          onClick={handleClear}
          className="text-sm font-semibold text-rose-600 hover:text-rose-700"
        >
          Clear
        </button>
      </div>

      <form onSubmit={handleSave} className="mt-5 grid gap-4 md:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-medium text-slate-800">Date of birth</span>
          <input
            type="date"
            required
            value={dateOfBirth}
            onChange={(e) => setDateOfBirth(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-100"
          />
        </label>
        <label className="space-y-2">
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
        <label className="space-y-2 md:col-span-2">
          <span className="text-sm font-medium text-slate-800">Gender (optional)</span>
          <div className="grid grid-cols-3 gap-2">
            {["Male", "Female", "Other"].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setGender(option as StudentProfile["gender"])}
                className={`rounded-lg border px-3 py-2 text-sm font-semibold transition ${
                  gender === option
                    ? "border-primary-300 bg-primary-50 text-primary-700"
                    : "border-slate-200 bg-white text-slate-700 hover:border-primary-200"
                }`}
              >
                {option}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setGender(undefined)}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:border-primary-200"
            >
              Prefer not to say
            </button>
          </div>
        </label>
        <div className="md:col-span-2 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:ring-offset-2"
          >
            Save profile
          </button>
          {message && <span className="text-sm text-emerald-700">{message}</span>}
        </div>
      </form>
    </div>
  );
}
