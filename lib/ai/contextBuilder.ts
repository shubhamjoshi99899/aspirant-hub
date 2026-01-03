import { SavedDoubt, UserProfile } from "@/lib/profile/types";
import { Exam } from "@/lib/types";

interface BuildContextInput {
  profile: UserProfile | null;
  examMeta?: Exam | null;
  recentDoubts: SavedDoubt[];
  question: string;
  topic?: string;
}

interface BuildContextResult {
  contextText: string;
  profileSummary: string;
  recentDoubtLines: string[];
  examMeta?: Exam | null;
}

const summarizeProfile = (profile: UserProfile | null): string => {
  if (!profile) {
    return "Anonymous visitor; no saved profile details.";
  }
  const education =
    profile.education?.highestQualification ??
    "not provided";
  return [
    `User id: ${profile.id}`,
    `Category: ${profile.category ?? "unspecified"}`,
    `Stage: ${profile.preparationStage ?? "unspecified"}`,
    `Weak topics: ${profile.weakTopics.length ? profile.weakTopics.join(", ") : "none noted"}`,
    `Target exams: ${profile.targetExams.length ? profile.targetExams.join(", ") : "none saved"}`,
    `Education: ${education}${profile.education?.stream ? ` (${profile.education.stream})` : ""}${
      profile.education?.graduationYear ? `, graduation year ${profile.education.graduationYear}` : ""
    }`
  ].join(" | ");
};

const summarizeDoubts = (recentDoubts: SavedDoubt[]): string[] => {
  return recentDoubts.map((item) => {
    const ts = item.ts ? new Date(item.ts).toISOString() : "unknown time";
    const topic = item.topic ? ` topic=${item.topic}` : "";
    const tags = item.tags?.length ? ` tags=${item.tags.join(",")}` : "";
    return `[${ts}] ${item.question}${topic}${tags}`;
  });
};

export const buildContext = ({
  profile,
  examMeta,
  recentDoubts,
  question,
  topic
}: BuildContextInput): BuildContextResult => {
  const profileSummary = summarizeProfile(profile);
  const recentDoubtLines = summarizeDoubts(recentDoubts);

  const examLine = examMeta
    ? `Exam: ${examMeta.name} (${examMeta.slug}) | Conducting body: ${examMeta.conductingBody} | Cutoff: ${examMeta.cutoffDate} | Official: ${examMeta.officialUrl}`
    : "Exam: not specified";

  const contextLines = [
    examLine,
    `Topic focus: ${topic ?? "general exam guidance"}`,
    `Profile: ${profileSummary}`,
    `Recent doubts (${recentDoubtLines.length || "none"}):`,
    recentDoubtLines.join("\n") || "None"
  ];

  return {
    contextText: contextLines.join("\n"),
    profileSummary,
    recentDoubtLines,
    examMeta
  };
};
