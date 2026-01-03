import { calculateAge } from "./age";
import { Category, EligibilityResult, ExamConfig, ReasonCode } from "./types";

const buildAgeText = (years: number, months: number) => {
  const yearLabel = years === 1 ? "year" : "years";
  const monthLabel = months === 1 ? "month" : "months";
  return `${years} ${yearLabel} ${months} ${monthLabel}`;
};

export function checkEligibilityForExam(
  dateOfBirth: string,
  category: Category,
  examConfig: ExamConfig
): EligibilityResult {
  const age = calculateAge(dateOfBirth, examConfig.cutoffDate);
  const maxAge = examConfig.ageLimits[category];

  const eligible =
    age.years < maxAge || (age.years === maxAge && age.months === 0);

  const reasonCode: ReasonCode = eligible ? "WITHIN_LIMIT" : "OVER_AGE";

  return {
    eligible,
    ageText: buildAgeText(age.years, age.months),
    maxAge,
    cutoffDate: examConfig.cutoffDate,
    reasonCode,
    examId: examConfig.id,
    examName: examConfig.name,
    category
  };
}

export const checkEligibility = checkEligibilityForExam;
