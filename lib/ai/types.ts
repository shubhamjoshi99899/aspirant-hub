export type AIConfidence = "low" | "medium" | "high";

export interface AISource {
  title: string;
  url: string;
}

export interface AIRequest {
  question: string;
  examId?: string;
  topic?: string;
  profileSummary: string;
  recentDoubts: string[];
  examMeta?: {
    id: string;
    slug: string;
    name: string;
    conductingBody?: string;
    officialUrl?: string;
    family?: string;
    cutoffDate?: string;
  };
  contextText?: string;
}

export interface AIResponse {
  answer: string;
  confidence: AIConfidence;
  sources: AISource[];
  tags: string[];
  disclaimer: string;
}

export interface AIProvider {
  answer(req: AIRequest): Promise<AIResponse>;
}
