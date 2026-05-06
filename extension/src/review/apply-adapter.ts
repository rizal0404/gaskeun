import type { PatchProposal, UndoBufferEntry } from "./types";

export function createUndoBufferEntry(proposal: PatchProposal): UndoBufferEntry {
  return {
    id: crypto.randomUUID(),
    proposal,
    createdAt: new Date().toISOString()
  };
}

export async function applyPatchProposalPlaceholder(proposal: PatchProposal): Promise<UndoBufferEntry> {
  return createUndoBufferEntry(proposal);
}
