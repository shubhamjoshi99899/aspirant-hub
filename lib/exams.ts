import exams from "@/data/exams/index.json";
import { Exam, ExamFamily, ExamStatus } from "./types";

export const examRegistry = exams as Exam[];

export const familyColors: Record<ExamFamily, string> = {
  SSC: "#2563eb",
  UPSC: "#7c3aed",
  BANKING: "#0d9488",
  RAILWAYS: "#e11d48"
};

export const examFamilies: ExamFamily[] = Array.from(
  new Set(examRegistry.map((exam) => exam.family))
) as ExamFamily[];

export const examStatuses: ExamStatus[] = ["OPEN", "UPCOMING", "CLOSED"];

export const getExamById = (id: string): Exam | undefined =>
  examRegistry.find((exam) => exam.id === id);

export const getExamBySlug = (slug: string): Exam | undefined =>
  examRegistry.find((exam) => exam.slug === slug || exam.id === slug);

export const getRelatedExams = (exam: Exam): Exam[] =>
  examRegistry.filter((item) => item.family === exam.family && item.id !== exam.id);
