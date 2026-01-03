import { buildContext } from "./contextBuilder";
import { getProvider } from "./providers";
import { AIResponse } from "./types";
import { fileProfileStore } from "@/lib/profile/fileStore";
import { SavedDoubt } from "@/lib/profile/types";
import { getExamById, getExamBySlug } from "@/lib/exams";

interface AnswerInput {
  question: string;
  examId?: string;
  userId: string;
  topic?: string;
  provider?: string;
}

const buildFallback = (examName?: string, officialUrl?: string): AIResponse => ({
  answer:
    "We could not generate a detailed answer right now. Please refer to the official notification for authoritative eligibility rules.",
  confidence: "low",
  sources: officialUrl ? [{ title: "Official notification", url: officialUrl }] : [],
  tags: [],
  disclaimer:
    "⚠️ Not official advice. Always verify with the official notification and do not treat this as a final eligibility decision."
});

const normalizeExam = (examId?: string) =>
  examId ? getExamBySlug(examId) ?? getExamById(examId) : undefined;

export const answerDoubt = async ({
  question,
  examId,
  userId,
  topic,
  provider: providerName
}: AnswerInput): Promise<AIResponse> => {
  const exam = normalizeExam(examId);

  const profile = await fileProfileStore.getOrCreateProfile(userId);
  const recentDoubts: SavedDoubt[] = await fileProfileStore.listRecentDoubts(
    userId,
    exam?.id,
    5
  );

  const { contextText, profileSummary, recentDoubtLines } = buildContext({
    profile,
    examMeta: exam,
    recentDoubts,
    question,
    topic
  });

  const provider = getProvider(providerName);
  let aiResponse: AIResponse;

  try {
    aiResponse = await provider.answer({
      question,
      examId: exam?.id,
      examMeta: exam
        ? {
            id: exam.id,
            slug: exam.slug,
            name: exam.name,
            conductingBody: exam.conductingBody,
            officialUrl: exam.officialUrl,
            family: exam.family,
            cutoffDate: exam.cutoffDate
          }
        : undefined,
      profileSummary,
      recentDoubts: recentDoubtLines,
      topic,
      contextText
    });
  } catch (error) {
    console.error("AI provider failure", error);
    aiResponse = buildFallback(exam?.name, exam?.officialUrl);
  }

  const sources =
    aiResponse.sources && aiResponse.sources.length > 0
      ? aiResponse.sources
      : exam?.officialUrl
        ? [{ title: `${exam.name} official notification`, url: exam.officialUrl }]
        : [];

  const disclaimerText = `⚠️ Not official advice. Always verify with the official notification${
    exam?.officialUrl ? ` (${exam.officialUrl})` : ""
  } before making decisions. Avoid treating this as a final eligibility verdict.`;

  const disclaimer = aiResponse.disclaimer?.includes("Not official advice")
    ? aiResponse.disclaimer
    : disclaimerText;

  return {
    ...aiResponse,
    sources,
    disclaimer
  };
};
