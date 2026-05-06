import type { AIProvider, GenerateTextInput, GenerateTextResult } from "./types";
import { proxyFetch, type ProxyFetchOptions, type ProxyFetchResult } from "./proxy-fetch";

interface ChatCompletionResponse {
  choices?: Array<{
    message?: {
      content?: string;
    };
  }>;
  error?: {
    message?: string;
  };
}

const DEFAULT_BASE_URL = "https://api.openai.com/v1";
const DEFAULT_MODEL = "gpt-4o-mini";
const DEFAULT_ENDPOINT_PATH = "/chat/completions";

export class OpenAICompatibleProvider implements AIProvider {
  id: string;
  name: string;
  defaultModel: string;
  defaultBaseUrl: string;
  defaultEndpointPath: string;
  requiresEndpointPath = true;
  private fetcher: (options: ProxyFetchOptions) => Promise<ProxyFetchResult>;

  constructor(options?: {
    id?: string;
    name?: string;
    defaultModel?: string;
    defaultBaseUrl?: string;
    defaultEndpointPath?: string;
    fetcher?: (options: ProxyFetchOptions) => Promise<ProxyFetchResult>;
  }) {
    this.id = options?.id || "openai";
    this.name = options?.name || "OpenAI";
    this.defaultModel = options?.defaultModel || DEFAULT_MODEL;
    this.defaultBaseUrl = options?.defaultBaseUrl || DEFAULT_BASE_URL;
    this.defaultEndpointPath = options?.defaultEndpointPath || DEFAULT_ENDPOINT_PATH;
    this.fetcher = options?.fetcher || proxyFetch;
  }

  async generateText(input: GenerateTextInput): Promise<GenerateTextResult> {
    const requestUrl = buildRequestUrl(input.baseUrl || this.defaultBaseUrl, input.endpointPath || this.defaultEndpointPath);
    const response = await this.fetcher({
      url: requestUrl,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${input.apiKey}`
      },
      body: JSON.stringify({
        model: input.model || this.defaultModel,
        messages: [
          {
            role: "system",
            content: "You are GASKEUN, an AI assistant specialized in Google Apps Script. Explain briefly and do not invent unavailable files."
          },
          {
            role: "user",
            content: input.prompt
          }
        ]
      })
    });

    const data = response.json() as ChatCompletionResponse;

    if (!response.ok) {
      const providerMessage = typeof data === "object" && data !== null && "error" in data ? getProviderErrorMessage(data) : undefined;
      throw new Error(providerMessage || `Provider request failed with status ${response.status} at ${requestUrl}`);
    }

    const text = getAssistantText(data);

    if (!text) {
      throw new Error("Provider returned an empty response");
    }

    return { text, raw: data };
  }
}

function buildRequestUrl(baseUrl: string, endpointPath: string): string {
  const normalizedBaseUrl = trimTrailingSlash(baseUrl);
  const normalizedEndpointPath = endpointPath.startsWith("/") ? endpointPath : `/${endpointPath}`;
  return `${normalizedBaseUrl}${normalizedEndpointPath}`;
}

function getAssistantText(data: unknown): string | undefined {
  const response = data as ChatCompletionResponse;
  return response.choices?.[0]?.message?.content?.trim();
}

function getProviderErrorMessage(data: object): string | undefined {
  const response = data as ChatCompletionResponse;
  return response.error?.message;
}

function trimTrailingSlash(value: string): string {
  return value.replace(/\/+$/, "");
}

export const testables = {
  buildRequestUrl
};
