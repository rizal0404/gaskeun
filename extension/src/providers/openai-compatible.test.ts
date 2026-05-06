import assert from "node:assert/strict";
import { OpenAICompatibleProvider, testables } from "./openai-compatible";

assert.equal(testables.buildRequestUrl("https://api.example.com/v1/", "chat/completions"), "https://api.example.com/v1/chat/completions");

const requests: Array<{ url: string; method: string; headers: Record<string, string>; body?: string }> = [];
const provider = new OpenAICompatibleProvider({
  fetcher: async (request) => {
    requests.push(request);
    return {
      ok: true,
      status: 200,
      text: () => JSON.stringify({ choices: [{ message: { content: " Halo GASKEUN " } }] }),
      json: () => ({ choices: [{ message: { content: " Halo GASKEUN " } }] })
    };
  }
});

const result = await provider.generateText({
  prompt: "Buat doGet",
  apiKey: "secret-key",
  model: "gpt-test",
  baseUrl: "https://api.example.com/v1",
  endpointPath: "/chat/completions"
});

assert.equal(result.text, "Halo GASKEUN");
assert.equal(requests[0]?.url, "https://api.example.com/v1/chat/completions");
assert.equal(requests[0]?.headers.Authorization, "Bearer secret-key");

const body = JSON.parse(requests[0]?.body ?? "{}");
assert.equal(body.model, "gpt-test");
assert.equal(body.messages.at(-1)?.content, "Buat doGet");
