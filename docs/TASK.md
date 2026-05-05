# TASK.md — GASKEUN Implementation Checklist & Logsheet

## 1. Project Status
Project: GASKEUN  
Current Phase: Phase 1 — Extension Shell MVP  
Last Updated: 2026-05-05  
Owner: Tonasa / GASKEUN Development Team  

## 2. Progress Dashboard

| Phase | Name | Status | Progress | Checkpoint |
|---|---|---:|---:|---|
| 0 | Project Foundation | Done | 100% | Foundation complete |
| 1 | Extension Shell MVP | In Progress | 91% | Build pass; manual test pending |
| 2 | Sidebar Chat MVP | Not Started | 0% | AI response visible |
| 3 | Context Reader | Not Started | 0% | Active file readable |
| 4 | Project Memory | Not Started | 0% | History per project |
| 5 | Review Mode | Not Started | 0% | Diff + apply/reject |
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
- [ ] T1.11 Manual test unpacked extension

### Exit Criteria
- [ ] Extension loads in Chrome.
- [ ] Sidebar appears on Apps Script editor.
- [ ] Sidebar does not appear on unrelated websites.
- [ ] No major console error.
- [x] TASK.md updated.

---

## 5. Phase 2 — Sidebar Chat MVP

### Objective
User dapat mengirim prompt dan menerima respons AI.

### Tasks
- [ ] T2.1 Create chat UI component
- [ ] T2.2 Create settings panel
- [ ] T2.3 Create provider selector
- [ ] T2.4 Create local storage wrapper
- [ ] T2.5 Save API key locally
- [ ] T2.6 Create AI provider interface
- [ ] T2.7 Implement first AI provider adapter
- [ ] T2.8 Add loading/error state
- [ ] T2.9 Render AI response
- [ ] T2.10 Add unit test for provider adapter
- [ ] T2.11 Manual test prompt-response

### Exit Criteria
- [ ] Prompt terkirim.
- [ ] Response AI tampil.
- [ ] API key tersimpan lokal.
- [ ] Error API ditampilkan jelas.
- [ ] No API key in console logs.

---

## 6. Phase 3 — Context Reader

### Objective
GASKEUN dapat membaca file aktif Apps Script dan mengirimkannya sebagai konteks opsional.

### Tasks
- [ ] T3.1 Create `context/` module
- [ ] T3.2 Detect current Apps Script project ID from URL
- [ ] T3.3 Detect active file name
- [ ] T3.4 Read active editor content using adapter
- [ ] T3.5 Add context sanitizer
- [ ] T3.6 Add include-context toggle
- [ ] T3.7 Build prompt envelope
- [ ] T3.8 Add unit test for prompt builder
- [ ] T3.9 Manual test: ask AI to explain active file

### Exit Criteria
- [ ] Active file content readable.
- [ ] User can disable context sharing.
- [ ] Prompt includes correct file name.
- [ ] Sensitive patterns masked.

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
- [ ] T5.1 Define patch proposal schema
- [ ] T5.2 Create patch parser
- [ ] T5.3 Create diff viewer
- [ ] T5.4 Create approve/reject buttons
- [ ] T5.5 Create apply adapter placeholder
- [ ] T5.6 Create undo buffer
- [ ] T5.7 Add risk level label
- [ ] T5.8 Manual test with sample Code.gs

### Exit Criteria
- [ ] Patch tampil sebagai review.
- [ ] User bisa reject.
- [ ] User bisa apply secara sadar.
- [ ] Undo buffer tersedia.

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

---

## 13. Current Next Action
Mulai dari:
1. Load unpacked extension dari `extension/dist`.
2. Buka `https://script.google.com/*`.
3. Verifikasi sidebar GASKEUN muncul.
4. Verifikasi sidebar tidak muncul di website lain.
5. Jika manual test pass, tandai T1.11 dan exit criteria Phase 1.
