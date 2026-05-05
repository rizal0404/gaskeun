# PRD.md — GASKEUN

## 1. Product Name
**GASKEUN**  
Singkatan operasional: **Google Apps Script Keun**  
Kategori: **AI Builder / Chrome Extension untuk Google Apps Script**

## 2. Product Vision
GASKEUN adalah Chrome Extension berbasis AI yang membantu pengguna membuat, memperbaiki, memahami, dan mem-publish aplikasi Google Apps Script langsung dari editor `script.google.com`.

Target awal bukan langsung menyaingi OKEGAS secara penuh, tetapi membangun **core engine yang stabil, modular, dapat diuji bertahap, dan mudah dikembangkan lintas AI coding tools**.

## 3. Problem Statement
Pengguna Google Apps Script sering mengalami masalah:
- Harus copy-paste kode dari ChatGPT/Cursor/Claude ke Apps Script.
- Sulit menjaga konteks project.
- Sulit memahami struktur file Apps Script.
- Sulit melakukan review perubahan kode.
- Tidak ada workflow AI coding yang langsung berada di editor Apps Script.
- Pengguna non-IT kesulitan membangun web app berbasis Google Sheets/Gmail/Drive.

## 4. Target User
### Primary User
- Pengguna Google Workspace.
- Staff operasional, admin, analyst, process engineer, procurement analyst.
- Pengguna non-IT yang ingin membuat aplikasi internal berbasis Google Sheets dan Apps Script.

### Secondary User
- Apps Script developer.
- Freelancer internal tools.
- Tim improvement / digital transformation.
- Tim corporate innovation.

## 5. Core Use Cases
1. User membuka `script.google.com`.
2. GASKEUN sidebar muncul di sisi editor.
3. User bertanya / memberi instruksi ke AI.
4. GASKEUN membaca konteks file project.
5. GASKEUN mengirim prompt + konteks ke AI provider.
6. AI menghasilkan jawaban atau patch kode.
7. User dapat:
   - hanya membaca jawaban,
   - copy kode,
   - review perubahan,
   - apply perubahan ke editor,
   - menyimpan chat history project,
   - menjalankan checklist implementasi.

## 6. MVP Scope

### MVP-1: Chrome Extension Core
Fitur:
- Manifest V3.
- Sidebar inject ke `script.google.com`.
- UI chat sederhana.
- Deteksi halaman Google Apps Script.
- Penyimpanan setting lokal.
- Input API key AI provider.
- Kirim prompt ke AI provider.
- Tampilkan response.

Tidak termasuk:
- Auto apply kode.
- Multi-file diff.
- Deployment Apps Script.
- Marketplace template.
- Payment system.

### MVP-2: Project Context Reader
Fitur:
- Membaca struktur project Apps Script dari DOM editor jika memungkinkan.
- Mengambil nama file aktif.
- Mengambil isi file aktif.
- Menyusun context pack:
  - active file name,
  - active file content,
  - user prompt,
  - previous chat summary.

### MVP-3: Review Mode
Fitur:
- AI menghasilkan usulan perubahan.
- GASKEUN menampilkan perubahan sebagai patch/diff.
- User menekan Apply secara manual.
- Ada undo buffer lokal.

### MVP-4: Apps Script API / clasp Bridge
Fitur:
- Alternatif integrasi via Apps Script API atau local workflow clasp.
- Pull/push project.
- Update file secara lebih stabil dibanding DOM manipulation.
- Basis untuk mode professional.

### MVP-5: Template & Skill System
Fitur:
- Template prompt untuk:
  - Google Sheets CRUD,
  - Dashboard,
  - Web App,
  - Gmail automation,
  - Approval flow,
  - PR/PO monitoring.
- Skill file untuk menjaga gaya coding, struktur Apps Script, dan security practice.

## 7. Out of Scope for Early MVP
- Payment gateway.
- Public template marketplace.
- Team collaboration.
- Custom domain publishing.
- Autonomous agent penuh.
- Cloud backend kompleks.
- Scraping agresif terhadap Google editor.
- Menyimpan source code user di server GASKEUN.

## 8. Success Metrics
### Technical Metrics
- Extension berhasil load di `script.google.com`.
- Sidebar muncul konsisten.
- Prompt ke AI provider berhasil.
- Response tampil di UI.
- Chat history tersimpan per project.
- File aktif dapat dibaca minimal 80% stabil pada target editor.
- Review patch dapat ditampilkan tanpa merusak kode.

### User Metrics
- User bisa membuat template Apps Script sederhana dalam <15 menit.
- User bisa memperbaiki error Apps Script dengan bantuan AI.
- User bisa membuat web app berbasis Google Sheets dari prompt.
- User non-IT dapat mengikuti workflow tanpa membuka banyak tools.

## 9. Key Product Modules
1. **Extension Shell**
   - manifest
   - service worker
   - content script
   - sidebar injection

2. **Sidebar UI**
   - chat panel
   - settings panel
   - provider selector
   - task/checkpoint panel

3. **AI Provider Layer**
   - Gemini adapter
   - OpenAI-compatible adapter
   - OpenRouter adapter
   - local LLM adapter later

4. **Context Engine**
   - read active file
   - summarize project
   - maintain project memory
   - prepare prompt envelope

5. **Patch Engine**
   - parse AI output
   - detect file target
   - generate diff
   - apply patch safely
   - undo last change

6. **Storage Layer**
   - chrome.storage.local
   - project-level chat history
   - API key storage
   - task progress

7. **Apps Script Bridge**
   - DOM bridge first
   - Apps Script API later
   - clasp bridge optional

8. **Template & Skill Library**
   - reusable prompts
   - code patterns
   - architecture snippets
   - safety checklist

## 10. Proposed Tech Stack
### Chrome Extension
- Manifest V3
- TypeScript
- Vite
- React
- Tailwind CSS
- Chrome Extension APIs:
  - storage
  - scripting
  - tabs
  - runtime
  - sidePanel or injected iframe/sidebar

### AI Layer
- Provider interface pattern:
  - `generateText()`
  - `generatePatch()`
  - `streamResponse()`
- Initial provider:
  - Gemini API or OpenAI-compatible endpoint
- Later:
  - OpenRouter
  - local model endpoint
  - Claude/OpenAI via user API key if available

### Testing
- Vitest for unit tests
- Playwright for extension UI/E2E tests
- Manual test checklist for Apps Script editor

### Build & Repository
- pnpm
- TypeScript strict mode
- ESLint
- Prettier
- GitHub repo
- conventional commits

## 11. Security Principles
- Do not send code to AI provider without user action.
- Warn user before sending project context.
- Store API keys locally only.
- Never log API key.
- Mask obvious secrets before sending prompt.
- Add review mode before apply.
- No autonomous apply in MVP.
- Add permission minimization in manifest.
- Restrict host permissions to `https://script.google.com/*`.

## 12. Recommended Initial Repository Structure

```text
gaskeun/
├─ docs/
│  ├─ PRD.md
│  ├─ AGENTS.md
│  ├─ SKILL.md
│  ├─ TASK.md
│  ├─ ARCHITECTURE.md
│  └─ DECISIONS.md
├─ extension/
│  ├─ manifest.json
│  ├─ src/
│  │  ├─ background/
│  │  ├─ content/
│  │  ├─ sidebar/
│  │  ├─ providers/
│  │  ├─ context/
│  │  ├─ patch/
│  │  ├─ storage/
│  │  └─ shared/
│  ├─ public/
│  ├─ package.json
│  └─ vite.config.ts
├─ examples/
│  ├─ apps-script-crud/
│  └─ sheets-dashboard/
└─ README.md
```

## 13. Development Phases

### Phase 0 — Project Foundation
Goal:
- Membuat fondasi repo, dokumentasi, dan standar kerja AI coding tools.

Deliverables:
- `PRD.md`
- `AGENTS.md`
- `SKILL.md`
- `TASK.md`
- repo structure
- initial README

Exit Criteria:
- Semua AI coding tools memahami product objective dan coding rules.
- Project bisa dibuka di Cursor/Codex/Claude/Antigravity tanpa kehilangan konteks.

---

### Phase 1 — Extension Shell MVP
Goal:
- Chrome extension bisa di-load sebagai unpacked extension.

Features:
- Manifest V3.
- Service worker aktif.
- Content script aktif di `script.google.com`.
- Sidebar placeholder muncul.

Exit Criteria:
- Buka Apps Script editor.
- Sidebar GASKEUN tampil.
- Console tidak error besar.
- Extension bisa reload.

---

### Phase 2 — Sidebar Chat MVP
Goal:
- User dapat mengetik prompt dan menerima respons AI.

Features:
- Chat UI.
- Provider config.
- API key input.
- Send prompt.
- Render response.
- Error state.

Exit Criteria:
- Prompt sederhana berhasil dijawab AI.
- API key tersimpan lokal.
- Response tampil di sidebar.

---

### Phase 3 — Context Reader
Goal:
- GASKEUN bisa membaca file aktif Apps Script.

Features:
- Detect active file.
- Read visible code editor content.
- Add context to prompt.
- Toggle include context.

Exit Criteria:
- User dapat menanyakan "jelaskan file ini".
- AI menjawab berdasarkan isi file aktif.

---

### Phase 4 — Project Memory & Chat History
Goal:
- Chat dan konteks tidak hilang saat reload.

Features:
- Store chat per script project.
- Auto-generate project ID from URL.
- Context summary.
- Clear history.

Exit Criteria:
- Reload browser tidak menghapus history.
- Project berbeda punya history berbeda.

---

### Phase 5 — Review Mode / Patch Proposal
Goal:
- AI tidak langsung mengubah kode. Semua perubahan ditinjau dulu.

Features:
- AI output structured patch.
- Diff viewer.
- Apply button.
- Reject button.
- Undo last applied patch.

Exit Criteria:
- User bisa melihat perubahan sebelum apply.
- Kode tidak berubah tanpa persetujuan user.

---

### Phase 6 — Apps Script Web App Builder Templates
Goal:
- GASKEUN mulai punya nilai produk nyata.

Templates:
- Google Sheets CRUD Web App.
- Dashboard KPI.
- Search Form.
- Approval Flow.
- Gmail Notification.
- PR/PO Monitoring.

Exit Criteria:
- User bisa membuat web app sederhana dari template + prompt.

---

### Phase 7 — Apps Script API / clasp Bridge
Goal:
- Integrasi lebih stabil dibanding membaca DOM editor.

Options:
1. Apps Script API.
2. clasp local workflow.
3. hybrid mode.

Exit Criteria:
- Pull/push project berjalan.
- Update file lebih aman.
- Cocok untuk power user.

---

### Phase 8 — Beta Hardening
Goal:
- Siap dipakai oleh user terbatas.

Features:
- Error handling.
- Logging lokal.
- Security review.
- Permission review.
- Manual test matrix.
- Packaging Chrome Web Store draft.

Exit Criteria:
- 10–20 user beta dapat mencoba tanpa blocker mayor.

## 14. Main Risks
| Risk | Impact | Mitigation |
|---|---|---|
| Google Apps Script editor DOM berubah | Context reader rusak | Pisahkan DOM adapter, siapkan Apps Script API/clasp bridge |
| AI output merusak kode | Project user rusak | Review mode, diff, undo, backup |
| API key bocor | Security issue | Local storage, masking, no logs |
| Extension permission terlalu luas | Ditolak user/store | Batasi host permission |
| Multi-tool context hilang | Development lambat | Gunakan AGENTS.md, SKILL.md, TASK.md, DECISIONS.md |
| Scope terlalu besar | Tidak selesai | Phase-based MVP |

## 15. Definition of Done
Sebuah fitur dianggap selesai jika:
- Ada task checklist yang dicentang di `TASK.md`.
- Ada minimal unit test untuk logic utama.
- Ada manual test note.
- Tidak menambah permission tanpa alasan.
- Tidak menyimpan data sensitif ke server.
- Dokumentasi diperbarui.
- Bisa dijelaskan ulang oleh AI coding tool lain hanya dari file docs.
