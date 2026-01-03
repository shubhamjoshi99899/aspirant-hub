import { AIConfidence, AIProvider, AIRequest, AIResponse } from "../types";

const SYSTEM_PROMPT = [
  "You are an exam mentor for Indian government exams.",
  "Ground every answer in the provided exam context and user profile.",
  "Never override deterministic eligibility logic; if unsure, say so and direct to the official notification.",
  "Always include the required disclaimer string in the response.",
  "Respond in concise paragraphs, not bullet points.",
  "Always return a strict JSON object with keys: answer, confidence, sources (array of {title,url}), tags (string array), disclaimer.",
  "Do not include any text outside the JSON. Confidence must be one of: low, medium, high."
].join("\n");

const parseConfidence = (value: unknown, fallback: AIConfidence): AIConfidence => {
  if (value === "high" || value === "medium" || value === "low") {
    return value;
  }
  return fallback;
};

const sanitizeResponse = (raw: unknown, fallback: AIResponse): AIResponse => {
  if (typeof raw !== "object" || raw === null) {
    return fallback;
  }

  const data = raw as Partial<AIResponse>;
  const sources =
    Array.isArray(data.sources) && data.sources.length > 0
      ? data.sources
          .filter((item) => item && typeof item === "object")
          .map((item) => ({
            title: typeof (item as { title?: string }).title === "string"
              ? (item as { title?: string }).title
              : "Official source",
            url: typeof (item as { url?: string }).url === "string"
              ? (item as { url?: string }).url
              : ""
          }))
          .filter((item) => item.url)
      : fallback.sources;

  const tags = Array.isArray(data.tags)
    ? data.tags.filter((tag): tag is string => typeof tag === "string")
    : fallback.tags;

  return {
    answer: typeof data.answer === "string" ? data.answer : fallback.answer,
    confidence: parseConfidence(data.confidence, fallback.confidence),
    sources,
    tags,
    disclaimer: typeof data.disclaimer === "string" ? data.disclaimer : fallback.disclaimer
  };
};

const buildContextText = (req: AIRequest) => {
  const exam = req.examMeta
    ? `${req.examMeta.name} (${req.examMeta.slug}) | Conducting body: ${req.examMeta.conductingBody ?? "N/A"} | Cutoff: ${req.examMeta.cutoffDate ?? "N/A"}`
    : "Unknown exam";

  const profile = `User profile: ${req.profileSummary || "anonymous"}`;

  const recent =
    req.recentDoubts.length > 0
      ? `Recent doubts:\n${req.recentDoubts.map((line, index) => `${index + 1}. ${line}`).join("\n")}`
      : "Recent doubts: none.";

  const topic = req.topic ? `Topic focus: ${req.topic}` : "Topic focus: general exam guidance.";

  return [exam, profile, topic, recent].join("\n");
};

const buildUserPrompt = (req: AIRequest) => {
  const contextBlock = req.contextText ?? buildContextText(req);
  return [
    "Use the context to answer the user's exam preparation doubt.",
    contextBlock,
    `Question: ${req.question}`,
    "Output JSON only with keys: answer, confidence, sources, tags, disclaimer."
  ].join("\n\n");
};

const fallbackResponse = (req: AIRequest, reason: string): AIResponse => {
  const sourceUrl = req.examMeta?.officialUrl;
  return {
    answer: `We could not generate a detailed answer right now (${reason}). Please check the official notification and use this as a starting point.`,
    confidence: "low",
    sources: sourceUrl ? [{ title: "Official notification", url: sourceUrl }] : [],
    tags: req.topic ? [req.topic] : [],
    disclaimer:
      "⚠️ Not official advice. Always verify with the official notification before making decisions."
  };
};

export class GeminiProvider implements AIProvider {
  async answer(req: AIRequest): Promise<AIResponse> {
    const apiKey = process.env.GEMINI_API_KEY ?? process.env.gemini_api_key;
    if (!apiKey) {
      return fallbackResponse(req, "missing API key");
    }

    const payload = {
      contents: [
        {
          role: "user",
          parts: [{ text: `${SYSTEM_PROMPT}\n\n${buildUserPrompt(req)}` }]
        }
      ],
      generationConfig: {
        temperature: 0.3,
        responseMimeType: "application/json"
      }
    };

    const fallback = fallbackResponse(req, "service unavailable");

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        }
      );

      if (!response.ok) {
        return fallbackResponse(req, `upstream ${response.status}`);
      }

      const data = (await response.json()) as {
        candidates?: Array<{
          content?: { parts?: Array<{ text?: string }> };
        }>;
      };

      const content = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
      if (!content) {
        return fallback;
      }

      let parsed: unknown;
      try {
        parsed = JSON.parse(content);
      } catch {
        return fallback;
      }

      return sanitizeResponse(parsed, fallback);
    } catch (error) {
      console.error("Gemini provider error", error);
      return fallback;
    }
  }
}
