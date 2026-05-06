const SECRET_PATTERNS: Array<[RegExp, string]> = [
  [/(api[_-]?key\s*[:=]\s*["'`])([^"'`\s]+)(["'`])/gi, "$1[MASKED_API_KEY]$3"],
  [/(token\s*[:=]\s*["'`])([^"'`\s]+)(["'`])/gi, "$1[MASKED_TOKEN]$3"],
  [/(password\s*[:=]\s*["'`])([^"'`\s]+)(["'`])/gi, "$1[MASKED_PASSWORD]$3"],
  [/AIza[0-9A-Za-z_-]{20,}/g, "[MASKED_GOOGLE_API_KEY]"]
];

export function sanitizeContextContent(content: string): string {
  return SECRET_PATTERNS.reduce((sanitized, [pattern, replacement]) => sanitized.replace(pattern, replacement), content);
}
