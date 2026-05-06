import assert from "node:assert/strict";
import { buildPromptEnvelope } from "./prompt-builder";

assert.equal(buildPromptEnvelope({ prompt: "Explain", includeContext: false }), "Explain");

const envelope = buildPromptEnvelope({
  prompt: "Jelaskan file ini",
  includeContext: true,
  context: {
    projectId: "abc123",
    fileName: "Code.gs",
    content: "const apiKey = 'AIzaSySecretSecretSecretSecret';\nfunction doGet() {}",
    detectedAt: "2026-05-05T00:00:00.000Z"
  }
});

assert.match(envelope, /Project ID: abc123/);
assert.match(envelope, /Active file: Code\.gs/);
assert.match(envelope, /\[MASKED_API_KEY\]/);
assert.doesNotMatch(envelope, /AIzaSySecret/);
assert.match(envelope, /Jelaskan file ini/);
