export type Category = "GEN" | "OBC" | "SC" | "ST";

export type ExamStatus = "UPCOMING" | "OPEN" | "CLOSED";
export type ExamFamily = "SSC" | "UPSC" | "BANKING" | "RAILWAYS";

export interface Exam {
  id: string;
  slug: string;
  name: string;
  conductingBody: string;
  cutoffDate: string; // YYYY-MM-DD
  ageLimits: Record<Category, number>;
  status: ExamStatus;
  officialUrl: string;
  family: ExamFamily;
  note?: string;
  imageUrl?: string;
}

export type ExamConfig = Exam;

export interface AgeResult {
  years: number;
  months: number;
}

export type ReasonCode = "WITHIN_LIMIT" | "OVER_AGE";

export interface EligibilityResult {
  eligible: boolean;
  ageText: string;
  maxAge: number;
  cutoffDate: string;
  reasonCode: ReasonCode;
  examId?: string;
  examName?: string;
  category?: Category;
}

export interface StudentProfile {
  dateOfBirth: string;
  category: Category;
  gender?: "Male" | "Female" | "Other";
}
