import { ensureSidebarContainer } from "./sidebar-container";
import { readAppsScriptContext } from "../context/apps-script-reader";
import type { GaskeunMessage, GaskeunMessageResponse } from "../shared/messages";

function initializeGaskeun(): void {
  ensureSidebarContainer();

  chrome.runtime.sendMessage(
    { type: "GASKEUN_SIDEBAR_READY", source: "content" },
    (_response: GaskeunMessageResponse) => undefined
  );
}

initializeGaskeun();

chrome.runtime.onMessage.addListener((message: GaskeunMessage, _sender, sendResponse: (response: GaskeunMessageResponse) => void) => {
  if (message.type === "GASKEUN_READ_CONTEXT") {
    sendResponse({ ok: true, context: readAppsScriptContext() });
    return false;
  }

  return false;
});
