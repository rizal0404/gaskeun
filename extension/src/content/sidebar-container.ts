const SIDEBAR_ID = "gaskeun-sidebar-root";
const PREVIEW_ID = "gaskeun-preview-root";
const DOCK_ID = "gaskeun-control-dock";
const LEFT_FILE_PANEL_MARKER = "gaskeun-left-file-panel-hidden";
const HOST_RESERVATION_ATTR = "data-gaskeun-host-reserved";
const HOST_RESERVATION_STYLE_ID = "gaskeun-host-reservation-style";
const PANEL_WIDTH = 480;
const PANEL_MIN_WIDTH = 360;
const PANEL_VIEWPORT_RATIO = 0.32;
const APPS_SCRIPT_HEADER_HEIGHT = 72;
const APPS_SCRIPT_TOOLBAR_HEIGHT = 40;
const APPS_SCRIPT_RAIL_WIDTH = 58;

let isGaskeunVisible = true;
let isPreviewVisible = false;
let hiddenFilePanel: HTMLElement | undefined;
let dockElement: HTMLDivElement | undefined;
let sidebarElement: HTMLDivElement | undefined;
let previewElement: HTMLDivElement | undefined;
let reservedHostElements: HTMLElement[] = [];
let reservationObserver: MutationObserver | undefined;
let reservationFrame = 0;

export function ensureSidebarContainer(): HTMLDivElement {
  const existingContainer = document.getElementById(SIDEBAR_ID);

  if (existingContainer instanceof HTMLDivElement) {
    return existingContainer;
  }

  const container = document.createElement("div");
  container.id = SIDEBAR_ID;
  container.style.position = "fixed";
  container.style.top = "0";
  container.style.right = "0";
  container.style.width = `${getPanelWidth()}px`;
  container.style.height = "100vh";
  container.style.zIndex = "2147483647";
  container.style.borderLeft = "1px solid #dadce0";
  container.style.boxShadow = "-4px 0 18px rgba(60, 64, 67, 0.10)";
  container.style.overflow = "hidden";
  container.style.background = "#ffffff";
  container.style.transition = "transform 180ms ease";
  sidebarElement = container;

  const iframe = document.createElement("iframe");
  iframe.title = "GASKEUN sidebar";
  iframe.src = chrome.runtime.getURL("index.html");
  iframe.style.width = "100%";
  iframe.style.height = "100%";
  iframe.style.border = "0";
  iframe.style.background = "transparent";

  container.append(iframe);
  dockElement = createControlDock(container);
  previewElement = createPreviewPanel();
  document.documentElement.append(dockElement);
  document.documentElement.append(previewElement);
  document.documentElement.append(container);
  syncLayout();
  startReservationObserver();

  return container;
}

function createControlDock(sidebar: HTMLDivElement): HTMLDivElement {
  const existingDock = document.getElementById(DOCK_ID);

  if (existingDock instanceof HTMLDivElement) {
    return existingDock;
  }

  const dock = document.createElement("div");
  dock.id = DOCK_ID;
  dock.style.position = "fixed";
  dock.style.top = `${APPS_SCRIPT_HEADER_HEIGHT}px`;
  dock.style.right = `${getPanelWidth()}px`;
  dock.style.zIndex = "2147483647";
  dock.style.display = "flex";
  dock.style.gap = "4px";
  dock.style.alignItems = "center";
  dock.style.height = `${APPS_SCRIPT_TOOLBAR_HEIGHT}px`;
  dock.style.background = "#ffffff";
  dock.style.border = "1px solid #dadce0";
  dock.style.borderRight = "0";
  dock.style.borderBottom = "1px solid #1a73e8";
  dock.style.borderRadius = "0";
  dock.style.boxShadow = "none";
  dock.style.padding = "0 10px";
  dock.style.minWidth = "148px";
  dock.style.boxSizing = "border-box";
  dock.style.justifyContent = "flex-end";
  dock.style.transition = "right 180ms ease";
  dock.append(
    createDockButton("\u2630", "Hide/unhide Apps Script File panel", () => toggleAppsScriptFilePanel()),
    createDockButton("G", "Toggle GASKEUN right sidebar", () => toggleGaskeunSidebar(sidebar)),
    createDockButton("\u25C9", "Toggle app preview", () => togglePreviewPanel())
  );
  return dock;
}

function createDockButton(label: string, title: string, onClick: () => void): HTMLButtonElement {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.title = title;
  button.style.width = "34px";
  button.style.height = "34px";
  button.style.border = "0";
  button.style.borderRadius = "7px";
  button.style.background = label === "G" ? "#e8f0fe" : "transparent";
  button.style.color = "#1a73e8";
  button.style.cursor = "pointer";
  button.style.fontWeight = "800";
  button.addEventListener("click", onClick);
  return button;
}

function createPreviewPanel(): HTMLDivElement {
  const existingPreview = document.getElementById(PREVIEW_ID);

  if (existingPreview instanceof HTMLDivElement) {
    return existingPreview;
  }

  const preview = document.createElement("div");
  preview.id = PREVIEW_ID;
  preview.style.position = "fixed";
  preview.style.top = `${APPS_SCRIPT_HEADER_HEIGHT + APPS_SCRIPT_TOOLBAR_HEIGHT}px`;
  preview.style.left = "0";
  preview.style.right = `${getPanelWidth()}px`;
  preview.style.width = "auto";
  preview.style.height = `calc(100vh - ${APPS_SCRIPT_HEADER_HEIGHT + APPS_SCRIPT_TOOLBAR_HEIGHT}px)`;
  preview.style.zIndex = "2147483646";
  preview.style.borderLeft = "1px solid #dadce0";
  preview.style.borderTop = "2px solid #1a73e8";
  preview.style.background = "#f8fafc";
  preview.style.boxShadow = "none";
  preview.style.opacity = "0";
  preview.style.pointerEvents = "none";
  preview.style.transform = "none";
  preview.style.transition = "opacity 160ms ease, left 180ms ease, right 180ms ease";
  preview.innerHTML = `
    <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid #dadce0;background:#fff;font:600 14px Inter,Arial,sans-serif;color:#202124">
      <span>App Preview</span>
      <span style="font-size:12px;color:#5f6368">HTML UI preview placeholder</span>
    </div>
    <div style="padding:18px;font:14px Inter,Arial,sans-serif;color:#475569;line-height:1.5">
      Preview panel siap untuk render UI/UX HTML aplikasi pada fase berikutnya.
    </div>`;
  return preview;
}

function toggleGaskeunSidebar(sidebar: HTMLDivElement): void {
  isGaskeunVisible = !isGaskeunVisible;
  sidebar.style.transform = isGaskeunVisible ? "translateX(0)" : `translateX(${getPanelWidth()}px)`;
  syncLayout();
}

function togglePreviewPanel(): void {
  const preview = document.getElementById(PREVIEW_ID);

  if (!(preview instanceof HTMLDivElement)) {
    return;
  }

  isPreviewVisible = !isPreviewVisible;
  preview.style.opacity = isPreviewVisible ? "1" : "0";
  preview.style.pointerEvents = isPreviewVisible ? "auto" : "none";
  syncLayout();
}

function syncLayout(): void {
  const panelWidth = getPanelWidth();
  const reservedWidth = getReservedWidth();

  if (sidebarElement) {
    sidebarElement.style.width = `${panelWidth}px`;
    sidebarElement.style.transform = isGaskeunVisible ? "translateX(0)" : `translateX(${panelWidth}px)`;
  }

  if (dockElement) {
    dockElement.style.right = `${reservedWidth}px`;
  }

  if (previewElement) {
    previewElement.style.left = `${getPreviewLeftOffset()}px`;
    previewElement.style.right = `${reservedWidth}px`;
    previewElement.style.opacity = isPreviewVisible ? "1" : "0";
    previewElement.style.pointerEvents = isPreviewVisible ? "auto" : "none";
  }

  applyHostReservation();
}


function applyHostReservation(): void {
  const reservedWidth = getReservedWidth();
  ensureReservationStyle(reservedWidth);
  reservedHostElements = findReservableHostElements();

  for (const element of reservedHostElements) {
    if (!element.hasAttribute(HOST_RESERVATION_ATTR)) {
      element.dataset.gaskeunPreviousMarginRight = element.style.marginRight;
      element.dataset.gaskeunPreviousMaxWidth = element.style.maxWidth;
      element.dataset.gaskeunPreviousTransition = element.style.transition;
      element.setAttribute(HOST_RESERVATION_ATTR, "true");
    }

    const nextMargin = reservedWidth > 0 ? `${reservedWidth}px` : element.dataset.gaskeunPreviousMarginRight || "";
    const nextMaxWidth = reservedWidth > 0 ? `calc(100vw - ${reservedWidth}px)` : element.dataset.gaskeunPreviousMaxWidth || "";

    if (element.style.marginRight !== nextMargin) {
      element.style.marginRight = nextMargin;
    }

    if (element.style.maxWidth !== nextMaxWidth) {
      element.style.maxWidth = nextMaxWidth;
    }

    element.style.transition = "none";
  }
}

function getReservedWidth(): number {
  return isGaskeunVisible ? getPanelWidth() : 0;
}

function getPanelWidth(): number {
  if (window.innerWidth < 700) {
    return window.innerWidth;
  }

  return Math.min(PANEL_WIDTH, Math.max(PANEL_MIN_WIDTH, Math.round(window.innerWidth * PANEL_VIEWPORT_RATIO)));
}

function getPreviewLeftOffset(): number {
  if (!isPreviewVisible) {
    return 0;
  }

  return APPS_SCRIPT_RAIL_WIDTH;
}

function ensureReservationStyle(reservedWidth: number): void {
  let style = document.getElementById(HOST_RESERVATION_STYLE_ID) as HTMLStyleElement | null;

  if (!style) {
    style = document.createElement("style");
    style.id = HOST_RESERVATION_STYLE_ID;
    document.documentElement.append(style);
  }

  style.textContent = `html { --gaskeun-reserved-width: ${reservedWidth}px; }`;
}

function findReservableHostElements(): HTMLElement[] {
  const elements = [
    document.querySelector<HTMLElement>("#gb"),
    document.querySelector<HTMLElement>(".pGxpHc"),
    document.querySelector<HTMLElement>("header[role='banner']"),
    findEditorHostContainer()
  ].filter((element): element is HTMLElement => Boolean(element));

  return Array.from(new Set(elements)).filter((element) => !element.closest(`#${SIDEBAR_ID}, #${PREVIEW_ID}, #${DOCK_ID}`));
}

function findEditorHostContainer(): HTMLElement | undefined {
  const candidates = Array.from(document.querySelectorAll<HTMLElement>("body > div, body > c-wiz, [role='main']"));
  return candidates
    .map((element) => ({ element, rect: element.getBoundingClientRect() }))
    .filter(({ rect }) => rect.top < 140 && rect.left < 120 && rect.width > window.innerWidth * 0.55 && rect.height > window.innerHeight * 0.45)
    .sort((a, b) => (b.rect.width * b.rect.height) - (a.rect.width * a.rect.height))[0]?.element;
}

function startReservationObserver(): void {
  if (reservationObserver) {
    return;
  }

  reservationObserver = new MutationObserver(() => {
    if (reservationFrame) {
      window.cancelAnimationFrame(reservationFrame);
    }

    reservationFrame = window.requestAnimationFrame(() => {
      reservationFrame = 0;
      syncLayout();
    });
  });
  reservationObserver.observe(document.body, { childList: true, subtree: true });
  window.addEventListener("resize", syncLayout);
}

function toggleAppsScriptFilePanel(): void {
  if (hiddenFilePanel) {
    hiddenFilePanel.style.display = hiddenFilePanel.dataset.gaskeunPreviousDisplay || "";
    hiddenFilePanel.removeAttribute(`data-${LEFT_FILE_PANEL_MARKER}`);
    hiddenFilePanel = undefined;
    syncLayout();
    return;
  }

  const panel = findAppsScriptFilePanel();

  if (!panel) {
    return;
  }

  panel.dataset.gaskeunPreviousDisplay = panel.style.display;
  panel.setAttribute(`data-${LEFT_FILE_PANEL_MARKER}`, "true");
  panel.style.display = "none";
  hiddenFilePanel = panel;
  syncLayout();
}

function findAppsScriptFilePanel(): HTMLElement | undefined {
  const candidates = Array.from(document.querySelectorAll<HTMLElement>("body *"));
  return candidates
    .map((element) => ({ element, rect: element.getBoundingClientRect(), text: normalizeText(element.innerText || element.textContent || "") }))
    .filter(({ rect, text }) => rect.left >= 40 && rect.left < 380 && rect.top >= 70 && rect.width >= 180 && rect.width <= 380 && rect.height >= 150 && text.includes("File"))
    .sort((a, b) => b.rect.height - a.rect.height)[0]?.element;
}

function normalizeText(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

