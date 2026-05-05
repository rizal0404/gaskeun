import { ensureSidebarContainer } from "./sidebar-container";
import type { GaskeunMessageResponse } from "../shared/messages";

function initializeGaskeun(): void {
  ensureSidebarContainer();

  chrome.runtime.sendMessage(
    { type: "GASKEUN_SIDEBAR_READY", source: "content" },
    (_response: GaskeunMessageResponse) => undefined
  );
}

initializeGaskeun();

