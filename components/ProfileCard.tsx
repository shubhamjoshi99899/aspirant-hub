"use client";

import { useState } from "react";
import EditProfileModal from "./EditProfileModal";
import type { UserProfile } from "@/lib/profile/types";

interface ProfileCardProps {
  profile: UserProfile;
  onProfileUpdated?: (profile: UserProfile) => void;
}

const formatDate = (value?: string) => {
  if (!value) return "Not set";
  const date = new Date(value);
  return isNaN(date.getTime()) ? value : date.toLocaleDateString();
};

export function ProfileCard({ profile, onProfileUpdated }: ProfileCardProps) {
  const [open, setOpen] = useState(false);
  const [localProfile, setLocalProfile] = useState(profile);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const saveProfile = async (data: Partial<UserProfile>) => {
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error("Failed to save");
      const json = (await res.json()) as { profile: UserProfile };
      setLocalProfile(json.profile);
      onProfileUpdated?.(json.profile);
    } catch (err) {
      console.error(err);
      setError("Could not update profile.");
    } finally {
      setSaving(false);
    }
  };

  const edu = localProfile.education;

  return (
    <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-700">Profile</p>
          <h3 className="text-lg font-semibold text-slate-900">Aspirant overview</h3>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="rounded-lg border border-primary-200 bg-white px-3 py-2 text-sm font-semibold text-primary-700 shadow-sm transition hover:border-primary-300"
        >
          Edit
        </button>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-sm text-slate-800">
          <p className="font-semibold text-slate-900">Personal</p>
          <p>Name: {localProfile.name || "Not set"}</p>
          <p>DOB: {formatDate(localProfile.dob)}</p>
          <p>Category: {localProfile.category ?? "Not set"}</p>
          <p>Gender: {localProfile.gender ?? "Not set"}</p>
        </div>
        <div className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-sm text-slate-800">
          <p className="font-semibold text-slate-900">Preparation</p>
          <p>Stage: {localProfile.preparationStage ?? "Not set"}</p>
          <p>
            Target exams:{" "}
            {localProfile.targetExams.length ? localProfile.targetExams.join(", ") : "Not set"}
          </p>
          <p>
            Weak topics: {localProfile.weakTopics.length ? localProfile.weakTopics.join(", ") : "None"}
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-sm text-slate-800">
        <p className="font-semibold text-slate-900">Education</p>
        <p>Highest qualification: {edu?.highestQualification ?? "Not set"}</p>
        <p>Stream: {edu?.stream ?? "Not set"}</p>
        <p>Graduation year: {edu?.graduationYear ?? "Not set"}</p>
      </div>

      {error && <p className="text-sm font-semibold text-rose-600">{error}</p>}
      {saving && <p className="text-sm text-slate-600">Saving...</p>}

      <EditProfileModal open={open} onClose={() => setOpen(false)} profile={localProfile} onSave={saveProfile} />
    </div>
  );
}

export default ProfileCard;
