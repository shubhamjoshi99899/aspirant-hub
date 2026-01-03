"use client";

import { EligibilityCalculator } from "./EligibilityCalculator";
import { Exam } from "@/lib/types";
import { useStoredProfile } from "@/lib/useStoredProfile";

interface ExamEligibilityExperienceProps {
  exam: Exam;
}

export function ExamEligibilityExperience({ exam }: ExamEligibilityExperienceProps) {
  const { profile } = useStoredProfile();

  return (
    <div className="space-y-4">
      {profile ? (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Using your saved profile ({profile.dateOfBirth}, {profile.category}) to auto-check this
          exam. You can tweak details below.
        </div>
      ) : (
        <div className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          Save your profile on the home page to auto-fill exams. For now, enter your details below.
        </div>
      )}
      <EligibilityCalculator
        exam={exam}
        prefillDateOfBirth={profile?.dateOfBirth}
        prefillCategory={profile?.category}
        autoCheck={Boolean(profile)}
      />
    </div>
  );
}
