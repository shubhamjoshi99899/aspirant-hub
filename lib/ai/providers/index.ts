import { AIProvider } from "../types";
import { GeminiProvider } from "./gemini";
import { OpenAIProvider } from "./openai";
import { PerplexityProvider } from "./perplexity";

const cachedProviders: Record<string, AIProvider> = {};

export const getProvider = (preferred?: string): AIProvider => {
  const providerName = (preferred ?? process.env.AI_PROVIDER ?? "openai").toLowerCase();

  if (cachedProviders[providerName]) {
    return cachedProviders[providerName];
  }

  switch (providerName) {
    case "gemini":
      cachedProviders[providerName] = new GeminiProvider();
      break;
    case "perplexity":
      cachedProviders[providerName] = new PerplexityProvider();
      break;
    case "openai":
    case "chatgpt":
    default:
      cachedProviders[providerName] = new OpenAIProvider();
      break;
  }

  return cachedProviders[providerName];
};
