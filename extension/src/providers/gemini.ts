import type { AIProvider, GenerateTextInput, GenerateTextResult } from "./types";
import { proxyFetch } from "./proxy-fetch";

interface GeminiResponse {
  candidates?: Array<{
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
  error?: {
    message?: string;
  };
}

export class GeminiProvider implements AIProvider {
  id = "gemini";
  name = "Gemini";
  defaultModel = "gemini-2.5-flash";
  defaultBaseUrl = "https://generativelanguage.googleapis.com/v1beta";
  defaultEndpointPath = "/models/{model}:generateContent";
  requiresEndpointPath = false;

  async generateText(input: GenerateTextInput): Promise<GenerateTextResult> {
    const model = encodeURIComponent(input.model || this.defaultModel);
    const requestUrl = `${trimTrailingSlash(input.baseUrl || this.defaultBaseUrl)}/models/${model}:generateContent?key=${encodeURIComponent(input.apiKey)}`;
    const response = await proxyFetch({
      url: requestUrl,
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `You are GASKEUN, an AI assistant specialized in Google Apps Script. Explain briefly and do not invent unavailable files.\n\nUSER REQUEST:\n${input.prompt}`
              }
            ]
          }
        ]
      })
    });

    const data = response.json() as GeminiResponse;

    if (!response.ok) {
      throw new Error(data.error?.message || `Gemini request failed with status ${response.status}`);
    }

    const text = data.candidates?.[0]?.content?.parts?.map((part) => part.text).filter(Boolean).join("\n").trim();

    if (!text) {
      throw new Error("Gemini returned an empty response");
    }

    return { text, raw: data };
  }
}

function trimTrailingSlash(value: string): string {
  return value.replace(/\/+$/, "");
}
