export interface AppsScriptContextSnapshot {
  projectId?: string;
  fileName?: string;
  content?: string;
  detectedAt: string;
}

export interface PromptEnvelopeInput {
  prompt: string;
  includeContext: boolean;
  context?: AppsScriptContextSnapshot;
}
