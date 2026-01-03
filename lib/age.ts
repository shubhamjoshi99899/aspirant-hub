import { AgeResult } from "./types";

const parseDate = (value: string): Date => {
  // Use UTC midnight to avoid timezone shifts
  return new Date(`${value}T00:00:00Z`);
};

export function calculateAge(dateOfBirth: string, cutoffDate: string): AgeResult {
  const birth = parseDate(dateOfBirth);
  const cutoff = parseDate(cutoffDate);

  if (Number.isNaN(birth.getTime()) || Number.isNaN(cutoff.getTime())) {
    throw new Error("Invalid date provided");
  }

  let years = cutoff.getUTCFullYear() - birth.getUTCFullYear();
  let months = cutoff.getUTCMonth() - birth.getUTCMonth();
  const days = cutoff.getUTCDate() - birth.getUTCDate();

  if (days < 0) {
    months -= 1;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  if (years < 0) {
    throw new Error("Cutoff date occurs before date of birth");
  }

  return { years, months };
}
