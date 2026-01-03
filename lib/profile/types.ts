import { AIConfidence, AISource } from "@/lib/ai/types";

export type PreparationStage = "exploring" | "preparing" | "revision";

export interface SavedDoubt {
  id: string;
  question: string;
  answer: string;
  examId?: string;
  topic?: string;
  tags: string[];
  confidence: AIConfidence | string;
  sources: AISource[];
  helpful?: boolean;
  ts: number;
}

export interface UserProfile {
  id: string;
  name?: string;
  dob?: string;
  category?: "GEN" | "OBC" | "SC" | "ST" | "EWS";
  gender?: string;
  education?: {
    highestQualification: string;
    stream?: string;
    graduationYear?: number;
  };
  targetExams: string[];
  preparationStage?: PreparationStage;
  weakTopics: string[];
  savedDoubts: SavedDoubt[];
  createdAt: number;
  updatedAt: number;
}
