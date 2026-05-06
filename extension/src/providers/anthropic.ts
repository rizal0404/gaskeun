import type { AIProvider, GenerateTextInput, GenerateTextResult } from "./types";
import { proxyFetch } from "./proxy-fetch";

interface AnthropicResponse {
  content?: Array<{
    type?: string;
    text?: string;
  }>;
  error?: {
    message?: string;
  };
}

export class AnthropicProvider implements AIProvider {
  id = "anthropic";
  name = "Anthropic";
  defaultModel = "claude-3-5-haiku-latest";
  defaultBaseUrl = "https://api.anthropic.com/v1";
  defaultEndpointPath = "/messages";
  requiresEndpointPath = true;

  async generateText(input: GenerateTextInput): Promise<GenerateTextResult> {
    const requestUrl = `${trimTrailingSlash(input.baseUrl || this.defaultBaseUrl)}${normalizePath(input.endpointPath || this.defaultEndpointPath)}`;
    const response = await proxyFetch({
      url: requestUrl,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": input.apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true"
      },
      body: JSON.stringify({
        model: input.model || this.defaultModel,
        max_tokens: 2048,
        system: "You are GASKEUN, an AI assistant specialized in Google Apps Script. Explain briefly and do not invent unavailable files.",
        messages: [
          {
            role: "user",
            content: input.prompt
          }
        ]
      })
    });

    const data = response.json() as AnthropicResponse;

    if (!response.ok) {
      throw new Error(data.error?.message || `Anthropic request failed with status ${response.status} at ${requestUrl}`);
    }

    const text = data.content?.filter((part) => part.type === "text" && part.text).map((part) => part.text).join("\n").trim();

    if (!text) {
      throw new Error("Anthropic returned an empty response");
    }

    return { text, raw: data };
  }
}

function normalizePath(value: string): string {
  return value.startsWith("/") ? value : `/${value}`;
}

function trimTrailingSlash(value: string): string {
  return value.replace(/\/+$/, "");
}
