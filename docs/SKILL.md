# SKILL.md — GASKEUN Development Skill & Implementation Standard

## 1. Skill Objective
File ini mendefinisikan kemampuan teknis yang harus dimiliki dan diterapkan oleh AI coding agent saat membangun GASKEUN.

Skill utama:
- Chrome Extension Manifest V3.
- React sidebar UI.
- Google Apps Script editor integration.
- AI provider abstraction.
- Local storage and project memory.
- Safe patch proposal and review.
- Modular development workflow.

## 2. Technical Domain Knowledge

### Chrome Extension MV3
Gunakan struktur:
- `manifest.json`
- `background/service-worker`
- `content script`
- `sidebar UI`
- `chrome.runtime` messaging
- `chrome.storage.local`

Prinsip:
- Background service worker untuk event handling.
- Content script untuk integrasi dengan `script.google.com`.
- Sidebar untuk UI utama.
- Storage untuk setting dan history.

### Google Apps Script Context
Target environment:
- URL: `https://script.google.com/*`
- Editor file:
  - `.gs`
  - `.html`
  - `appsscript.json`

Apps Script web app pattern:
```js
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index');
}
```

Client-server bridge:
```js
google.script.run
  .withSuccessHandler(handleSuccess)
  .withFailureHandler(handleError)
  .serverFunction();
```

### AI Provider Abstraction
Jangan hardcode provider.

Gunakan pola:
```ts
interface AIProvider {
  id: string;
  name: string;
  generateText(input: GenerateTextInput): Promise<GenerateTextResult>;
}
```

Provider awal:
- Gemini adapter atau OpenAI-compatible adapter.

Provider lanjutan:
- OpenRouter.
- Claude-compatible.
- Local LLM endpoint.

## 3. Prompt Engineering Standard
Setiap prompt ke AI provider harus dibungkus dalam struktur:

```text
SYSTEM:
You are GASKEUN, an AI assistant specialized in Google Apps Script.

PROJECT CONTEXT:
- Project ID:
- Active file:
- Active file content:
- Relevant chat summary:

USER REQUEST:
...

OUTPUT RULES:
- Explain briefly.
- If changing code, return structured patch.
- Do not invent unavailable files.
- Warn if request is risky.
```

## 4. Patch Output Standard
Jika AI diminta mengubah kode, output harus diarahkan menjadi JSON atau block terstruktur:

```json
{
  "type": "patch_proposal",
  "targetFile": "Code.gs",
  "explanation": "Add doGet handler",
  "riskLevel": "low",
  "proposedContent": "function doGet() {...}"
}
```

Jangan langsung apply tanpa review.

## 5. Storage Standard
Gunakan `chrome.storage.local` untuk:
- API key encrypted/obfuscated if possible.
- provider setting.
- chat history.
- project memory.
- last checkpoint.
- undo buffer.

Key naming:
```text
gaskeun.settings
gaskeun.project.{projectId}.chat
gaskeun.project.{projectId}.summary
gaskeun.project.{projectId}.tasks
gaskeun.project.{projectId}.undo
```

## 6. Security Checklist
Sebelum mengirim prompt:
- Tampilkan toggle "Include current file context".
- Mask value yang terlihat seperti API key.
- Jangan kirim seluruh project secara default.
- Jangan simpan prompt di remote server.
- Jangan console.log API key.
- Jangan auto-apply patch.

## 7. UI Standard
Sidebar minimal:
- Header: GASKEUN
- Project status badge
- Chat area
- Prompt input
- Include Context toggle
- Provider selector
- Settings button
- Checkpoint panel
- Review patch panel

Tone UI:
- Clean.
- Developer-friendly.
- Non-IT friendly.
- Bahasa Indonesia default, English optional later.

## 8. Testing Standard
Minimal test:
- Provider adapter unit test.
- Storage wrapper unit test.
- Prompt builder unit test.
- Context sanitizer unit test.
- Patch parser unit test.

Manual test:
1. Load unpacked extension.
2. Open `script.google.com`.
3. Confirm sidebar appears.
4. Save API key.
5. Send prompt.
6. Receive response.
7. Reload page and confirm chat persists.
8. Ask AI to explain active file.
9. Generate patch.
10. Reject patch.
11. Apply patch only after review.

## 9. Error Handling Standard
Setiap error harus memiliki:
- user message,
- technical message,
- retry suggestion.

Contoh:
```ts
{
  userMessage: "Gagal menghubungi AI provider. Periksa API key atau koneksi.",
  technicalMessage: error.message,
  canRetry: true
}
```

## 10. Phase Discipline
Jangan membangun:
- marketplace,
- payment,
- cloud sync,
- user account,
- autonomous apply,
- custom domain,
sebelum Phase 8 selesai.

## 11. Apps Script Template Skill
Template awal yang wajib disiapkan pada Phase 6:
1. Google Sheets CRUD Web App.
2. Dashboard KPI.
3. Search PR/Material.
4. Approval Flow.
5. Gmail Notification.
6. Simple Login by Email Domain.

## 12. Code Review Checklist
Sebelum merge:
- TypeScript build pass.
- ESLint pass.
- No API key logs.
- No unnecessary permission.
- No direct DOM hard dependency without adapter.
- TASK.md updated.
- Manual test result written.
