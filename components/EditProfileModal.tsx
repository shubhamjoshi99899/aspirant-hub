"use client";

import { useState } from "react";
import type { UserProfile } from "@/lib/profile/types";

interface EditProfileModalProps {
  open: boolean;
  onClose: () => void;
  profile: UserProfile;
  onSave: (data: Partial<UserProfile>) => Promise<void>;
}

const categories: UserProfile["category"][] = ["GEN", "OBC", "SC", "ST", "EWS"];

export function EditProfileModal({ open, onClose, profile, onSave }: EditProfileModalProps) {
  const [form, setForm] = useState<Partial<UserProfile>>(profile);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    try {
      await onSave(form);
      onClose();
    } catch (err) {
      console.error(err);
      setError("Could not save profile.");
    } finally {
      setSaving(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Edit profile</h3>
          <button
            onClick={onClose}
            className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-slate-300"
          >
            Close
          </button>
        </div>

        <div className="mt-4 space-y-3">
          <div className="grid gap-3 md:grid-cols-2">
            <label className="text-sm text-slate-700">
              Name
              <input
                value={form.name ?? ""}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none ring-primary-200 focus:border-primary-500 focus:ring-2"
              />
            </label>
            <label className="text-sm text-slate-700">
              Date of birth
              <input
                type="date"
                value={form.dob ?? ""}
                onChange={(e) => setForm((prev) => ({ ...prev, dob: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none ring-primary-200 focus:border-primary-500 focus:ring-2"
              />
            </label>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <label className="text-sm text-slate-700">
              Category
              <select
                value={form.category ?? ""}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, category: e.target.value as UserProfile["category"] }))
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none ring-primary-200 focus:border-primary-500 focus:ring-2"
              >
                <option value="">Select</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>
            <label className="text-sm text-slate-700">
              Gender
              <input
                value={form.gender ?? ""}
                onChange={(e) => setForm((prev) => ({ ...prev, gender: e.target.value }))}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none ring-primary-200 focus:border-primary-500 focus:ring-2"
              />
            </label>
            <label className="text-sm text-slate-700">
              Stage
              <select
                value={form.preparationStage ?? ""}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    preparationStage: e.target.value as UserProfile["preparationStage"]
                  }))
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none ring-primary-200 focus:border-primary-500 focus:ring-2"
              >
                <option value="">Choose</option>
                <option value="exploring">Exploring</option>
                <option value="preparing">Preparing</option>
                <option value="revision">Revision</option>
              </select>
            </label>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <label className="text-sm text-slate-700 md:col-span-2">
              Highest qualification
              <input
                value={form.education?.highestQualification ?? ""}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    education: { ...prev.education, highestQualification: e.target.value }
                  }))
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none ring-primary-200 focus:border-primary-500 focus:ring-2"
              />
            </label>
            <label className="text-sm text-slate-700">
              Stream
              <input
                value={form.education?.stream ?? ""}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    education: { ...prev.education, stream: e.target.value }
                  }))
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none ring-primary-200 focus:border-primary-500 focus:ring-2"
              />
            </label>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            <label className="text-sm text-slate-700">
              Graduation year
              <input
                type="number"
                value={form.education?.graduationYear ?? ""}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    education: {
                      ...prev.education,
                      graduationYear: e.target.value ? Number(e.target.value) : undefined
                    }
                  }))
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none ring-primary-200 focus:border-primary-500 focus:ring-2"
              />
            </label>
            <label className="text-sm text-slate-700 md:col-span-2">
              Target exams (comma separated)
              <input
                value={form.targetExams?.join(", ") ?? ""}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    targetExams: e.target.value
                      .split(",")
                      .map((v) => v.trim())
                      .filter(Boolean)
                  }))
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none ring-primary-200 focus:border-primary-500 focus:ring-2"
              />
            </label>
          </div>

          <label className="text-sm text-slate-700">
            Weak topics (comma separated)
            <input
              value={form.weakTopics?.join(", ") ?? ""}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  weakTopics: e.target.value
                    .split(",")
                    .map((v) => v.trim())
                    .filter(Boolean)
                }))
              }
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 outline-none ring-primary-200 focus:border-primary-500 focus:ring-2"
            />
          </label>
        </div>

        {error && <p className="mt-3 text-sm font-semibold text-rose-600">{error}</p>}

        <div className="mt-5 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-300"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="rounded-lg bg-primary-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700 disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditProfileModal;
