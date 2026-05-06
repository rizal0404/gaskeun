import type { GaskeunMessage, GaskeunMessageResponse, ProxyFetchMessage } from "../shared/messages";

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ "gaskeun.installedAt": new Date().toISOString() });
});

async function handleProxyFetch(payload: ProxyFetchMessage["payload"]): Promise<GaskeunMessageResponse> {
  try {
    const response = await fetch(payload.url, {
      method: payload.method,
      headers: payload.headers,
      body: payload.body
    });

    const body = await response.text();
    return { ok: true, status: response.status, body };
  } catch (error) {
    return {
      ok: false,
      message: error instanceof Error ? error.message : "Background fetch failed"
    };
  }
}

chrome.runtime.onMessage.addListener(
  (message: GaskeunMessage, sender, sendResponse: (response: GaskeunMessageResponse) => void) => {
    if (message.type === "GASKEUN_PING" || message.type === "GASKEUN_SIDEBAR_READY") {
      sendResponse({ ok: true, message: "GASKEUN background ready" });
      return false;
    }

    if (message.type === "GASKEUN_PROXY_FETCH") {
      handleProxyFetch(message.payload)
        .then(sendResponse)
        .catch(() => sendResponse({ ok: false, message: "Unexpected proxy error" }));
      return true;
    }

    if (message.type === "GASKEUN_READ_CONTEXT" && sender.tab?.id !== undefined) {
      chrome.tabs.sendMessage(sender.tab.id, message, sendResponse);
      return true;
    }

    sendResponse({ ok: false, message: "Unsupported GASKEUN message" });
    return false;
  }
);
