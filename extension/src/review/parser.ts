import type { PatchProposal, PatchRiskLevel } from "./types";

const JSON_BLOCK_PATTERN = /```(?:json)?\s*([\s\S]*?)```/i;

export function parsePatchProposal(text: string): PatchProposal | undefined {
  const candidates = [extractJsonBlock(text), text].filter(Boolean);

  for (const candidate of candidates) {
    const parsed = parseJson(candidate);


    if (isPatchProposal(parsed)) {
      return normalizePatchProposal(parsed);
    }
  }

  return undefined;
}

function extractJsonBlock(text: string): string | undefined {
  return text.match(JSON_BLOCK_PATTERN)?.[1]?.trim();
}

function parseJson(value: string | undefined): unknown {
  if (!value) {
    return undefined;
  }

  try {
    return JSON.parse(value);
  } catch {
    return undefined;
  }
}

function isPatchProposal(value: unknown): value is PatchProposal {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as PatchProposal;
  return typeof candidate.title === "string" && Array.isArray(candidate.files) && candidate.files.every((file) => typeof file.path === "string" && typeof file.after === "string");
}

function normalizePatchProposal(proposal: PatchProposal): PatchProposal {
  return {
    title: proposal.title,
    risk: normalizeRisk(proposal.risk),
    rationale: proposal.rationale,
    files: proposal.files.map((file) => ({
      path: file.path,
      before: file.before,
      after: file.after,
      summary: file.summary
    }))
  };
}

function normalizeRisk(risk: PatchRiskLevel | string | undefined): PatchRiskLevel {
  if (risk === "low" || risk === "medium" || risk === "high") {
    return risk;
  }

  return "medium";
}
