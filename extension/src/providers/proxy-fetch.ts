import type { ProxyFetchMessage, GaskeunMessageResponse } from "../shared/messages";

export interface ProxyFetchOptions {
  url: string;
  method: string;
  headers: Record<string, string>;
  body?: string;
}

export interface ProxyFetchResult {
  ok: boolean;
  status: number;
  text: () => string;
  json: () => unknown;
}

export async function proxyFetch(options: ProxyFetchOptions): Promise<ProxyFetchResult> {
  const message: ProxyFetchMessage = {
    type: "GASKEUN_PROXY_FETCH",
    source: "sidebar",
    payload: {
      url: options.url,
      method: options.method,
      headers: options.headers,
      body: options.body
    }
  };

  const response = await chrome.runtime.sendMessage(message) as GaskeunMessageResponse;

  if (!response.ok && !response.status) {
    throw new Error(response.message || "Background proxy request failed");
  }

  const status = response.status ?? 0;
  const bodyText = response.body ?? "";

  return {
    ok: status >= 200 && status < 300,
    status,
    text: () => bodyText,
    json: () => {
      try {
        return JSON.parse(bodyText);
      } catch {
        return { error: { message: bodyText.slice(0, 500) } };
      }
    }
  };
}