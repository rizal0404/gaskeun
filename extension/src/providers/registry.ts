import { AnthropicProvider } from "./anthropic";
import { GeminiProvider } from "./gemini";
import { OpenAICompatibleProvider } from "./openai-compatible";
import type { AIProvider } from "./types";

const providers: AIProvider[] = [
  new GeminiProvider(),
  new OpenAICompatibleProvider({
    id: "openai",
    name: "OpenAI",
    defaultModel: "gpt-4o-mini",
    defaultBaseUrl: "https://api.openai.com/v1",
    defaultEndpointPath: "/chat/completions"
  }),
  new AnthropicProvider(),
  new OpenAICompatibleProvider({
    id: "openrouter",
    name: "OpenRouter",
    defaultModel: "openai/gpt-4o-mini",
    defaultBaseUrl: "https://openrouter.ai/api/v1",
    defaultEndpointPath: "/chat/completions"
  }),
  new OpenAICompatibleProvider({
    id: "9router",
    name: "9router",
    defaultModel: "kr/claude-sonnet-4.5",
    defaultBaseUrl: "http://localhost:20128/v1",
    defaultEndpointPath: "/chat/completions"
  }),
  new OpenAICompatibleProvider({
    id: "sumopod",
    name: "Sumopod",
    defaultModel: "gpt-4o-mini",
    defaultBaseUrl: "https://ai.sumopod.com/v1",
    defaultEndpointPath: "/chat/completions"
  }),
  new OpenAICompatibleProvider({
    id: "groq",
    name: "Groq",
    defaultModel: "llama-3.1-8b-instant",
    defaultBaseUrl: "https://api.groq.com/openai/v1",
    defaultEndpointPath: "/chat/completions"
  }),
  new OpenAICompatibleProvider({
    id: "custom",
    name: "Custom",
    defaultModel: "gpt-4o-mini",
    defaultBaseUrl: "http://localhost:11434/v1",
    defaultEndpointPath: "/chat/completions"
  })
];

export function getProviders(): AIProvider[] {
  return providers;
}

export function getProvider(providerId: string): AIProvider | undefined {
  return providers.find((provider) => provider.id === providerId);
}

export function getDefaultProvider(): AIProvider {
  return providers[0];
}
