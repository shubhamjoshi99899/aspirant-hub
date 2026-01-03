import { AIProvider, AIRequest, AIResponse } from "../types";

export class PerplexityProvider implements AIProvider {
  // Placeholder to keep interface compatibility for future rollout.
  async answer(_req: AIRequest): Promise<AIResponse> {
    throw new Error("Provider not enabled");
  }
}
