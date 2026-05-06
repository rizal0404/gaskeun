export type PatchRiskLevel = "low" | "medium" | "high";

export interface PatchProposalFile {
  path: string;
  before?: string;
  after: string;
  summary?: string;
}

export interface PatchProposal {
  title: string;
  risk: PatchRiskLevel;
  files: PatchProposalFile[];
  rationale?: string;
}

export interface UndoBufferEntry {
  id: string;
  proposal: PatchProposal;
  createdAt: string;
}
