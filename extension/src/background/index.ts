import type { GaskeunMessage, GaskeunMessageResponse } from "../shared/messages";

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({ "gaskeun.installedAt": new Date().toISOString() });
});

chrome.runtime.onMessage.addListener(
  (message: GaskeunMessage, _sender, sendResponse: (response: GaskeunMessageResponse) => void) => {
    if (message.type === "GASKEUN_PING" || message.type === "GASKEUN_SIDEBAR_READY") {
      sendResponse({ ok: true, message: "GASKEUN background ready" });
      return false;
    }

    sendResponse({ ok: false, message: "Unsupported GASKEUN message" });
    return false;
  }
);

