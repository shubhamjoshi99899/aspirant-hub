"use client";

import { useEffect, useState } from "react";
import { Category, StudentProfile } from "./types";

const STORAGE_KEY = "exam-eligibility-profile";

const isValidCategory = (value: string): value is Category =>
  value === "GEN" || value === "OBC" || value === "SC" || value === "ST";

export function useStoredProfile() {
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<StudentProfile>;
        if (parsed.dateOfBirth && parsed.category && isValidCategory(parsed.category)) {
          setProfile({
            dateOfBirth: parsed.dateOfBirth,
            category: parsed.category,
            gender: parsed.gender
          });
        }
      }
    } catch (error) {
      console.error("Failed to read stored profile", error);
    } finally {
      setReady(true);
    }
  }, []);

  const saveProfile = (value: StudentProfile) => {
    setProfile(value);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
  };

  const clearProfile = () => {
    setProfile(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return { profile, saveProfile, clearProfile, ready };
}
