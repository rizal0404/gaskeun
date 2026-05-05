const SIDEBAR_ID = "gaskeun-sidebar-root";

export function ensureSidebarContainer(): HTMLDivElement {
  const existingContainer = document.getElementById(SIDEBAR_ID);

  if (existingContainer instanceof HTMLDivElement) {
    return existingContainer;
  }

  const container = document.createElement("div");
  container.id = SIDEBAR_ID;
  container.style.position = "fixed";
  container.style.top = "72px";
  container.style.right = "16px";
  container.style.width = "360px";
  container.style.height = "calc(100vh - 96px)";
  container.style.zIndex = "2147483647";
  container.style.borderRadius = "16px";
  container.style.boxShadow = "0 20px 60px rgba(15, 23, 42, 0.28)";
  container.style.overflow = "hidden";

  const iframe = document.createElement("iframe");
  iframe.title = "GASKEUN sidebar";
  iframe.src = chrome.runtime.getURL("index.html");
  iframe.style.width = "100%";
  iframe.style.height = "100%";
  iframe.style.border = "0";
  iframe.style.background = "transparent";

  container.append(iframe);
  document.documentElement.append(container);

  return container;
}

