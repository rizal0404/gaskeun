import type { AppsScriptContextSnapshot } from "./types";

const CODE_SELECTOR = ".cm-content, .view-line, textarea, [contenteditable='true']";

export function detectProjectId(url = window.location.href): string | undefined {
  const match = url.match(/\/projects\/([^/?#]+)/);
  return match?.[1];
}

export function detectActiveFileName(documentRef: Document = document): string | undefined {
  const selected = documentRef.querySelector<HTMLElement>("[aria-selected='true'], .selected, .active");
  const label = selected?.textContent?.trim();

  if (label && /\.(gs|js|html|json)$/i.test(label)) {
    return label.split(/\s+/)[0];
  }

  return documentRef.title.split("-").map((part) => part.trim()).find((part) => /\.(gs|js|html|json)$/i.test(part));
}

export function readActiveEditorContent(documentRef: Document = document): string | undefined {
  const nodes = Array.from(documentRef.querySelectorAll<HTMLElement>(CODE_SELECTOR));
  const content = nodes.map((node) => getNodeText(node)).filter(Boolean).join("\n").trim();
  return content || undefined;
}

export function readAppsScriptContext(): AppsScriptContextSnapshot {
  return {
    projectId: detectProjectId(),
    fileName: detectActiveFileName(),
    content: readActiveEditorContent(),
    detectedAt: new Date().toISOString()
  };
}

function getNodeText(node: HTMLElement): string {
  if (node instanceof HTMLTextAreaElement) {
    return node.value;
  }

  return node.innerText || node.textContent || "";
}
