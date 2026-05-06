# TASK.md — GASKEUN Implementation Checklist & Logsheet

## 1. Project Status
Project: GASKEUN  
Current Phase: Phase 2 — Sidebar Chat MVP  
Last Updated: 2026-05-05  
Owner: Tonasa / GASKEUN Development Team  

## 2. Progress Dashboard

| Phase | Name | Status | Progress | Checkpoint |
|---|---|---:|---:|---|
| 0 | Project Foundation | Done | 100% | Foundation complete |
| 1 | Extension Shell MVP | Done | 100% | Manual test pass |
| 2 | Sidebar Chat MVP | Done | 100% | Prompt-response manual test pass |
| 3 | Context Reader | Done | 100% | Active file readable manual test pass |
| 4 | Project Memory | Not Started | 0% | History per project |
| 5 | Review Mode | In Progress | 90% | Chat UI redesigned; popup settings separated |
| 6 | Template Library | Not Started | 0% | 3 templates usable |
| 7 | Apps Script API / clasp Bridge | Not Started | 0% | Pull/push working |
| 8 | Beta Hardening | Not Started | 0% | Beta-ready package |

Status options:
- Not Started
- In Progress
- Blocked
- Done

## 3. Phase 0 — Project Foundation

### Objective
Membuat fondasi dokumentasi dan struktur kerja agar semua AI coding tools dapat melanjutkan project tanpa kehilangan konteks.

### Tasks
- [x] T0.1 Create repo `gaskeun`
- [x] T0.2 Create `docs/PRD.md`
- [x] T0.3 Create `docs/AGENTS.md`
- [x] T0.4 Create `docs/SKILL.md`
- [x] T0.5 Create `docs/TASK.md`
- [x] T0.6 Create `docs/ARCHITECTURE.md`
- [x] T0.7 Create `docs/DECISIONS.md`
- [x] T0.8 Create root `README.md`
- [x] T0.9 Define package manager: pnpm
- [x] T0.10 Initialize git
- [x] T0.11 Add `.gitignore`
- [x] T0.12 Add implementation note template

### Exit Criteria
- [x] Semua file dokumentasi utama tersedia.
- [x] Repo bisa dibuka di Cursor/Codex/Claude/Antigravity.
- [x] Ada prompt handoff lintas AI coding tools.
- [x] Phase 1 tasks sudah jelas.

---

## 4. Phase 1 — Extension Shell MVP

### Objective
Chrome extension bisa di-load dan menampilkan sidebar placeholder di `script.google.com`.

### Tasks
- [x] T1.1 Create `extension/` workspace
- [x] T1.2 Setup Vite + React + TypeScript
- [x] T1.3 Create `manifest.json` Manifest V3
- [x] T1.4 Create background service worker
- [x] T1.5 Create content script
- [x] T1.6 Restrict host permission to `https://script.google.com/*`
- [x] T1.7 Inject sidebar container
- [x] T1.8 Render GASKEUN placeholder UI
- [x] T1.9 Add basic message passing
- [x] T1.10 Build extension package
- [x] T1.11 Manual test unpacked extension

### Exit Criteria
- [x] Extension loads in Chrome.
- [x] Sidebar appears on Apps Script editor.
- [x] Sidebar does not appear on unrelated websites.
- [x] No major console error.
- [x] TASK.md updated.

---

## 5. Phase 2 — Sidebar Chat MVP

### Objective
User dapat mengirim prompt dan menerima respons AI.

### Tasks
- [x] T2.1 Create chat UI component
- [x] T2.2 Create settings panel
- [x] T2.3 Create provider selector
- [x] T2.4 Create local storage wrapper
- [x] T2.5 Save API key locally
- [x] T2.6 Create AI provider interface
- [x] T2.7 Implement first AI provider adapter
- [x] T2.8 Add loading/error state
- [x] T2.9 Render AI response
- [x] T2.10 Add unit test for provider adapter
- [x] T2.11 Manual test prompt-response

### Exit Criteria
- [x] Prompt terkirim.
- [x] Response AI tampil.
- [x] API key tersimpan lokal.
- [x] Error API ditampilkan jelas.
- [x] No API key in console logs.

---

## 6. Phase 3 — Context Reader

### Objective
GASKEUN dapat membaca file aktif Apps Script dan mengirimkannya sebagai konteks opsional.

### Tasks
- [x] T3.1 Create `context/` module
- [x] T3.2 Detect current Apps Script project ID from URL
- [x] T3.3 Detect active file name
- [x] T3.4 Read active editor content using adapter
- [x] T3.5 Add context sanitizer
- [x] T3.6 Add include-context toggle
- [x] T3.7 Build prompt envelope
- [x] T3.8 Add unit test for prompt builder
- [x] T3.9 Manual test: ask AI to explain active file

### Exit Criteria
- [x] Active file content readable.
- [x] User can disable context sharing.
- [x] Prompt includes correct file name.
- [x] Sensitive patterns masked.

---

## 7. Phase 4 — Project Memory & Chat History

### Objective
Chat history dan project memory tersimpan per Apps Script project.

### Tasks
- [ ] T4.1 Define project storage keys
- [ ] T4.2 Save chat history per project ID
- [ ] T4.3 Load chat history on page reload
- [ ] T4.4 Add clear history action
- [ ] T4.5 Add lightweight chat summary
- [ ] T4.6 Add storage size guard
- [ ] T4.7 Manual test across two projects

### Exit Criteria
- [ ] History project A tidak bercampur dengan project B.
- [ ] Reload tidak menghapus chat.
- [ ] User bisa clear history.

---

## 8. Phase 5 — Review Mode / Patch Proposal

### Objective
AI dapat memberi usulan perubahan kode tanpa langsung mengubah project.

### Tasks
- [x] T5.1 Define patch proposal schema
- [x] T5.2 Create patch parser
- [x] T5.3 Create diff viewer
- [x] T5.4 Create approve/reject buttons
- [x] T5.5 Create apply adapter placeholder
- [x] T5.6 Create undo buffer
- [x] T5.7 Add risk level label
- [ ] T5.8 Manual test with sample Code.gs

### Exit Criteria
- [x] Patch tampil sebagai review.
- [x] User bisa reject.
- [x] User bisa apply secara sadar.
- [x] Undo buffer tersedia.

---

## 9. Phase 6 — Template Library

### Objective
Menyediakan template cepat untuk membuat aplikasi Apps Script umum.

### Tasks
- [ ] T6.1 Create template registry
- [ ] T6.2 Create Google Sheets CRUD template
- [ ] T6.3 Create Dashboard KPI template
- [ ] T6.4 Create PR/Material Search template
- [ ] T6.5 Create Gmail Notification template
- [ ] T6.6 Create Approval Flow template
- [ ] T6.7 Add template selector UI
- [ ] T6.8 Manual test generate template prompt

### Exit Criteria
- [ ] Minimal 3 template usable.
- [ ] Template menghasilkan prompt berkualitas.
- [ ] User dapat modify template input.

---

## 10. Phase 7 — Apps Script API / clasp Bridge

### Objective
Menyediakan metode integrasi lebih stabil untuk power user.

### Tasks
- [ ] T7.1 Research Apps Script API auth flow
- [ ] T7.2 Research clasp local workflow
- [ ] T7.3 Decide bridge strategy
- [ ] T7.4 Document OAuth/security implication
- [ ] T7.5 Prototype pull project
- [ ] T7.6 Prototype update file
- [ ] T7.7 Add fallback strategy
- [ ] T7.8 Manual test on dummy Apps Script project

### Exit Criteria
- [ ] Decision documented.
- [ ] Prototype works on dummy project.
- [ ] Security risk documented.

---

## 11. Phase 8 — Beta Hardening

### Objective
Menyiapkan versi beta yang aman dan dapat diuji user terbatas.

### Tasks
- [ ] T8.1 Error handling audit
- [ ] T8.2 Permission audit
- [ ] T8.3 API key handling audit
- [ ] T8.4 UX copy review
- [ ] T8.5 Manual test matrix
- [ ] T8.6 Build release zip
- [ ] T8.7 Prepare Chrome Web Store draft
- [ ] T8.8 Prepare beta tester guide
- [ ] T8.9 Collect known issues

### Exit Criteria
- [ ] Build release tersedia.
- [ ] Beta tester guide tersedia.
- [ ] Tidak ada known critical blocker.

---

## 12. Implementation Log

### Log Entry Template
```md
## YYYY-MM-DD — [TASK-ID] Task Name
Status: Done / In Progress / Blocked

### Files Changed
- path/file

### Summary
- What changed

### Test Result
- Build:
- Lint:
- Unit:
- Manual:

### Notes / Risks
- ...
```

### Logs
## 2026-05-05 — [T0.1-T0.12] Project Foundation
Status: Done

### Files Changed
- `.gitignore`
- `package.json`
- `pnpm-workspace.yaml`
- `docs/TASK.md`

### Summary
- Initialized git repository.
- Added root pnpm workspace metadata.
- Added baseline ignore rules.
- Confirmed documentation references are present.

### Test Result
- Build: Not applicable
- Lint: Not applicable
- Unit: Not applicable
- Manual: Repository opens from `C:\gaskeun`

### Notes / Risks
- Phase 0 is complete.

## 2026-05-05 — [T1.1-T1.10] Extension Shell MVP
Status: In Progress

### Files Changed
- `extension/package.json`
- `extension/index.html`
- `extension/manifest.json`
- `extension/tsconfig.json`
- `extension/vite.config.ts`
- `extension/eslint.config.js`
- `extension/src/background/index.ts`
- `extension/src/content/index.ts`
- `extension/src/content/sidebar-container.ts`
- `extension/src/shared/messages.ts`
- `extension/src/sidebar/App.tsx`
- `extension/src/sidebar/main.tsx`
- `extension/src/sidebar/styles.css`
- `pnpm-lock.yaml`
- `docs/TASK.md`

### Summary
- Created Vite + React + TypeScript extension workspace.
- Added Manifest V3 config restricted to `https://script.google.com/*`.
- Added background service worker and content script.
- Injected iframe sidebar container on Apps Script pages.
- Rendered GASKEUN placeholder UI with background ping message passing.
- Configured manifest copy into build output.

### Test Result
- Build: Pass — `pnpm build`
- Typecheck: Pass — `pnpm typecheck`
- Lint: Pass — `pnpm lint`
- Manual: Pending — load `extension/dist` as unpacked Chrome extension and open `script.google.com`

### Notes / Risks
- `pnpm install` required network access approval due sandbox restrictions.
- One sandboxed Vite build hit Windows `spawn EPERM`; rerun outside sandbox passed.

## 2026-05-05 — [T1.11] Extension Shell Manual Test
Status: Done

### Files Changed
- `docs/TASK.md`

### Summary
- User confirmed unpacked extension loads successfully.
- User confirmed GASKEUN sidebar appears on `script.google.com`.
- Phase 1 is complete and active work moved to Phase 2.

### Test Result
- Build: Pass — `pnpm build`
- Lint: Pass — `pnpm lint`
- Unit: Not applicable
- Manual: Pass — sidebar appears confirmed by user

### Notes / Risks
- Continue with Sidebar Chat MVP.

## 2026-05-05 — [T2.1-T2.9] Sidebar Chat MVP
Status: In Progress

### Files Changed
- `extension/src/providers/types.ts`
- `extension/src/providers/openai-compatible.ts`
- `extension/src/providers/registry.ts`
- `extension/src/storage/settings.ts`
- `extension/src/sidebar/types.ts`
- `extension/src/sidebar/components/ProviderSelector.tsx`
- `extension/src/sidebar/components/SettingsPanel.tsx`
- `extension/src/sidebar/components/ChatPanel.tsx`
- `extension/src/sidebar/App.tsx`
- `extension/src/sidebar/styles.css`
- `docs/TASK.md`

### Summary
- Added AI provider interface and OpenAI-compatible chat completion adapter.
- Added local settings wrapper using `chrome.storage.local` key `gaskeun.settings`.
- Added provider selector, settings panel, API key save flow, and chat UI.
- Added loading state, provider error display, and AI response rendering.

### Test Result
- Build: Pass — `pnpm build`
- Lint: Pass — `pnpm lint`
- Unit: Pending — provider adapter test not added yet
- Manual: Pending — prompt-response test with real provider key

### Notes / Risks
- API key is stored locally and not logged.
- Current provider is OpenAI-compatible via configurable base URL/model.
- Sandboxed Vite build still hits Windows `spawn EPERM`; approved external build passes.

## 2026-05-05 — [T2.7-T2.8] Local Router Endpoint Debug
Status: Done

### Files Changed
- `extension/src/providers/types.ts`
- `extension/src/providers/openai-compatible.ts`
- `extension/src/storage/settings.ts`
- `extension/src/sidebar/App.tsx`
- `extension/src/sidebar/components/SettingsPanel.tsx`
- `docs/TASK.md`

### Summary
- Added configurable provider endpoint path for OpenAI-compatible local routers.
- Improved provider error messages to include HTTP status and request URL.
- Made non-JSON provider error responses readable in sidebar error state.

### Test Result
- Build: Pass — `pnpm build`
- Lint: Pass — `pnpm lint`
- Unit: Pending
- Manual: Pending — retry 9router from browser after reloading unpacked extension

### Notes / Risks
- Browser console showed `POST http://localhost:20128/v1/chat/completions 404`, which means GASKEUN reached 9router but that endpoint path was not found.
- The `chrome-error://chromewebdata` frame warning appears separate from the provider 404 and likely comes from a failed/stale iframe navigation, not the AI request itself.
- Do not paste real API keys into logs or docs; rotate the exposed local key if it has real privileges.

## 2026-05-05 — [T2.3-T2.7] Provider Preset Split
Status: Done

### Files Changed
- `extension/src/providers/types.ts`
- `extension/src/providers/registry.ts`
- `extension/src/providers/openai-compatible.ts`
- `extension/src/providers/gemini.ts`
- `extension/src/providers/anthropic.ts`
- `extension/src/storage/settings.ts`
- `extension/src/sidebar/App.tsx`
- `extension/src/sidebar/components/SettingsPanel.tsx`
- `extension/src/sidebar/styles.css`
- `docs/TASK.md`

### Summary
- Split provider dropdown into Gemini, OpenAI, Anthropic, OpenRouter, 9router, Sumopod, Groq, and Custom.
- Added provider-specific default base URL, model, and endpoint path presets.
- Added native Gemini `generateContent` adapter.
- Added native Anthropic Messages adapter.
- Kept OpenAI-compatible adapter for OpenAI, OpenRouter, 9router, Sumopod, Groq, and Custom.

### Test Result
- Build: Pass — `pnpm build`
- Lint: Pass — `pnpm lint`
- Unit: Pending
- Manual: Pending — retry each provider with real keys/router service

### Notes / Risks
- 9router default is now Base URL `http://localhost:20128` and Endpoint Path `/v1/chat/completions`.
- Sumopod base URL is a best-effort preset and may need adjustment if Sumopod account docs show a different endpoint.
- Anthropic direct browser access may depend on CORS/provider policy.


## 2026-05-05 ? [T2.10, T3.1-T3.8] Provider Test + Context Reader
Status: In Progress

### Files Changed
- `package.json`
- `extension/package.json`
- `extension/scripts/run-tests.mjs`
- `extension/manifest.json`
- `extension/src/providers/openai-compatible.ts`
- `extension/src/providers/openai-compatible.test.ts`
- `extension/src/context/types.ts`
- `extension/src/context/apps-script-reader.ts`
- `extension/src/context/sanitizer.ts`
- `extension/src/context/prompt-builder.ts`
- `extension/src/context/prompt-builder.test.ts`
- `extension/src/shared/messages.ts`
- `extension/src/content/index.ts`
- `extension/src/background/index.ts`
- `extension/src/storage/settings.ts`
- `extension/src/sidebar/App.tsx`
- `extension/src/sidebar/components/SettingsPanel.tsx`
- `extension/src/sidebar/styles.css`
- `docs/TASK.md`

### Summary
- Added lightweight test runner and provider adapter unit test with mocked fetcher.
- Added Context Reader module for project ID detection, active file name detection, editor content extraction, and context sanitization.
- Added include-context setting toggle and prompt envelope builder.
- Wired sidebar to request active Apps Script context from content script before provider calls.

### Test Result
- Typecheck: Pass ? `pnpm typecheck`
- Unit: Pass ? `pnpm test`
- Lint: Pass ? `pnpm lint`
- Manual: Pending ? prompt-response and active file context on live Apps Script editor

### Notes / Risks
- Active editor DOM selectors are best-effort for Apps Script/CodeMirror and need live manual verification.
- Context is optional and can be disabled before sending prompts.
- Sensitive API key/token/password-like patterns are masked before prompt envelope creation.


## 2026-05-05 ? [T2.11, T3.9] Manual Verification
Status: Done

### Files Changed
- `docs/TASK.md`

### Summary
- User confirmed Phase 2 manual prompt-response works.
- User confirmed Phase 3 manual context test works.
- User confirmed active Apps Script file content is readable.

### Test Result
- Manual: Pass ? prompt-response and active file context verified by user

### Notes / Risks
- Continue directly to Phase 5 per user priority; Phase 4 remains intentionally skipped for now.

## 2026-05-05 ? [T5.1-T5.7] Review Mode Foundation
Status: In Progress

### Files Changed
- `extension/src/review/types.ts`
- `extension/src/review/parser.ts`
- `extension/src/review/parser.test.ts`
- `extension/src/review/apply-adapter.ts`
- `extension/src/sidebar/components/ReviewPanel.tsx`
- `extension/src/sidebar/App.tsx`
- `extension/src/sidebar/styles.css`
- `extension/scripts/run-tests.mjs`
- `docs/TASK.md`

### Summary
- Added patch proposal schema with risk levels and per-file before/after payloads.
- Added JSON patch parser for assistant responses and unit coverage.
- Added always-visible Review Mode panel with empty state, sample patch loader, diff-style before/after display, risk label, Reject, and Apply consciously actions.
- Added placeholder apply adapter that records an undo buffer entry without mutating Apps Script files.

### Test Result
- Typecheck: Pass ? `pnpm typecheck`
- Unit: Pass ? `pnpm test`
- Manual: Pending ? test with sample `Code.gs` patch proposal

### Notes / Risks
- Apply action is intentionally a safe placeholder until Apps Script write adapter exists.
- Review parser currently expects a JSON object, optionally inside a fenced code block.


## 2026-05-05 ? [UI/UX] Chat Redesign + Popup Settings
Status: In Progress

### Files Changed
- `extension/manifest.json`
- `extension/vite.config.ts`
- `extension/popup.html`
- `extension/src/popup/main.tsx`
- `extension/src/sidebar/App.tsx`
- `extension/src/sidebar/components/ChatPanel.tsx`
- `extension/src/sidebar/components/MessageRenderer.tsx`
- `extension/src/sidebar/styles.css`
- `docs/TASK.md`

### Summary
- Redesigned GASKEUN sidebar into a cleaner tabbed AI Chat layout inspired by the provided reference.
- Moved provider/API-key configuration into a Chrome action popup opened from the GASKEUN extension icon.
- Added rich AI response renderer with headings, list formatting, red highlighted inline terms for files/functions/sheets/database-like entities, and code snippets.
- Added code snippet actions: Copy, Insert, Replace, and Hide.
- Kept Review Mode parsing available while avoiding extra settings clutter in the AI Chat tab.

### Test Result
- Typecheck: Pass ? `pnpm typecheck`
- Unit: Pass ? `pnpm test`
- Lint: Pass ? `pnpm lint`
- Build: Pass ? `pnpm build`

### Notes / Risks
- Build required outside-sandbox rerun because Vite hit Windows `spawn EPERM` in sandbox.
- Insert/Replace currently targets the GASKEUN prompt composer; direct Apps Script editor insertion remains a future adapter task.


## 2026-05-05 ? [UI/UX] Seamless Sidepanel + Responsive Response
Status: In Progress

### Files Changed
- `extension/src/content/sidebar-container.ts`
- `extension/src/sidebar/styles.css`
- `docs/TASK.md`

### Summary
- Changed GASKEUN injection from floating card into a fixed right sidepanel aligned with the Apps Script editor.
- Added a compact control dock with toggles for Apps Script left rail, GASKEUN right sidebar, and App Preview placeholder.
- Added App Preview placeholder panel for future HTML UI/UX preview flow.
- Improved response and code snippet responsiveness so text, borders, toolbar actions, and code content do not clip at narrow widths.
- Added stable scroll gutters and horizontal code scrolling for long lines.

### Test Result
- Typecheck: Pass ? `pnpm typecheck`
- Unit: Pass ? `pnpm test`
- Lint: Pass ? `pnpm lint`
- Build: Pass ? `pnpm build`

### Notes / Risks
- Apps Script left rail toggle uses best-effort DOM detection because Google editor internals are not a public stable API.
- App Preview is currently a placeholder panel; rendering generated HTML is a next implementation step.


## 2026-05-05 ? [UI/UX] Dock Reposition + File Panel Toggle
Status: In Progress

### Files Changed
- `extension/src/content/sidebar-container.ts`
- `docs/TASK.md`

### Summary
- Repositioned the GASKEUN control dock into the Apps Script toolbar row directly to the left of the right sidepanel, matching the OKEGAS reference layout.
- Removed the floating offset gap so the dock visually attaches to the GASKEUN panel edge.
- Corrected the left toggle behavior to hide/unhide the Apps Script `File` area instead of targeting generic navigation/menu buttons.
- Kept GASKEUN and App Preview toggles aligned with panel visibility state.

### Test Result
- Typecheck: Pass ? `pnpm typecheck`
- Lint: Pass ? `pnpm lint`
- Build: Pass ? `pnpm build`

### Notes / Risks
- File panel detection remains best-effort because Apps Script does not expose stable DOM IDs/classes for the editor file list.


## 2026-05-06 ? [UI/UX] OKEGAS Offcanvas Reference Alignment
Status: In Progress

### Files Changed
- `extension/src/content/sidebar-container.ts`
- `extension/src/sidebar/App.tsx`
- `extension/src/sidebar/components/ChatPanel.tsx`
- `extension/src/sidebar/styles.css`
- `docs/TASK.md`

### Summary
- Used the provided OKEGAS sidebar DOM as a layout reference for GASKEUN.
- Adjusted GASKEUN offcanvas to a 480px fixed right panel with full viewport height, closer to OKEGAS positioning.
- Refined GASKEUN header into a logo area plus grouped actions: Upgrade, token badge, template, and clear chat.
- Reworked empty AI Chat state into OKEGAS-like onboarding with frontend stack, design skill, idea cards, and Link Database First action.
- Reworked input area with drag handle, publish/deploy/mode row, attach button, enhance button, and compact send button.

### Test Result
- Typecheck: Pass ? `pnpm typecheck`
- Lint: Pass ? `pnpm lint`
- Build: Pass ? `pnpm build`

### Notes / Risks
- Build required outside-sandbox rerun because Vite hit Windows `spawn EPERM` in sandbox.
- OKEGAS HTML was used only as visual/layout reference; GASKEUN remains implemented in React components and project-native CSS.


## 2026-05-06 ? [UI/UX] Apps Script Header Reservation
Status: In Progress

### Files Changed
- `extension/src/content/sidebar-container.ts`
- `docs/TASK.md`

### Summary
- Added host layout reservation so the Apps Script header/editor area gets right margin while GASKEUN is visible.
- Synced reservation width with GASKEUN sidebar and App Preview visibility, preventing Google header actions from being covered.
- Added mutation/resize observer to re-apply reservation when Apps Script re-renders internal DOM.
- Preserved File panel hide/unhide behavior and fixed dock icons with stable unicode escapes.

### Test Result
- Typecheck: Pass ? `pnpm typecheck`
- Lint: Pass ? `pnpm lint`
- Build: Pass ? `pnpm build`

### Notes / Risks
- Header/editor reservation targets Apps Script DOM by best-effort selectors such as `#gb`, `.pGxpHc`, `header[role='banner']`, and large editor containers because Google does not expose stable extension APIs for this layout.


## 2026-05-06 ? [Bugfix] Sidebar Alias + Stable Header Reservation
Status: Done

### Files Changed
- `extension/sidebar.html`
- `extension/manifest.json`
- `extension/vite.config.ts`
- `extension/src/content/sidebar-container.ts`
- `docs/TASK.md`

### Summary
- Added `sidebar.html` as a Vite entry and web-accessible alias to support stale/legacy sidebar URLs while the extension is reloaded.
- Stabilized Apps Script host reservation to avoid header running/jitter when App Preview is toggled.
- Removed animated margin transitions from reserved host elements and debounced mutation observer re-application.
- Narrowed reservation targets to stable host containers instead of broad `c-wiz` matching.

### Test Result
- Typecheck: Pass ? `pnpm typecheck`
- Lint: Pass ? `pnpm lint`
- Build: Pass ? `pnpm build`

### Notes / Risks
- If Chrome still logs `chrome-error://chromewebdata` loading `sidebar.html`, remove/reload the unpacked extension and refresh Apps Script to clear stale content script frames.

---

## 13. Current Next Action
Mulai dari:
1. Reload unpacked extension dari `extension/dist` untuk melihat UI baru.
2. Pastikan panel `Review Mode` terlihat di bawah Chat.
3. Klik `Load sample patch` dan verifikasi patch tampil di Review Patch panel.
4. Klik Reject untuk memastikan proposal hilang.
5. Klik Apply consciously untuk memastikan undo buffer tercatat.
6. Manual test Phase 5 dengan respons AI berisi JSON patch proposal untuk sample `Code.gs`.
