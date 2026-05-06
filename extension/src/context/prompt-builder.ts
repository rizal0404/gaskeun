import { sanitizeContextContent } from "./sanitizer";
import type { PromptEnvelopeInput } from "./types";

export function buildPromptEnvelope({ prompt, includeContext, context }: PromptEnvelopeInput): string {
  if (!includeContext || !context?.content?.trim()) {
    return prompt;
  }

  const fileName = context.fileName || "Unknown active file";
  const projectId = context.projectId || "Unknown project";
  const sanitizedContent = sanitizeContextContent(context.content).trim();

  return [
    "Use the active Google Apps Script file as optional context.",
    `Project ID: ${projectId}`,
    `Active file: ${fileName}`,
    "",
    "```javascript",
    sanitizedContent,
    "```",
    "",
    "User prompt:",
    prompt
  ].join("\n");
}
