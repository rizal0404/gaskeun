# AGENTS.md — GASKEUN AI Coding Agent Guide

## 1. Purpose
File ini adalah instruksi utama untuk semua AI coding tools yang mengerjakan GASKEUN, termasuk Cursor, Codex, Claude, Antigravity, atau tool lain.

Tujuannya:
- Menjaga konteks project tetap konsisten.
- Mencegah perubahan liar.
- Memastikan semua agent mengikuti arsitektur modular.
- Membuat setiap tahap bisa dites sebelum lanjut ke tahap berikutnya.

## 2. Product Summary
GASKEUN adalah Chrome Extension berbasis AI untuk membantu user membangun, memperbaiki, dan memahami aplikasi Google Apps Script langsung dari editor `script.google.com`.

Core concept:
- Inject sidebar ke Apps Script editor.
- User chat dengan AI.
- Extension membaca konteks project.
- AI memberi jawaban atau patch kode.
- User review sebelum apply.
- Project memory disimpan lokal per Apps Script project.

## 3. Development Principles
Semua agent wajib mengikuti prinsip berikut:

1. **Modular First**
   - Jangan membuat file raksasa.
   - Pisahkan extension shell, sidebar UI, provider layer, context engine, patch engine, storage.

2. **Core Before Advanced**
   - Jangan membuat marketplace, payment, autonomous mode, atau custom domain sebelum MVP core stabil.

3. **Review Before Apply**
   - Tidak boleh membuat fitur yang otomatis mengubah kode user tanpa review eksplisit.

4. **Permission Minimalism**
   - Jangan menambah Chrome permission jika tidak diperlukan.
   - Host permission awal hanya untuk `https://script.google.com/*`.

5. **Local-First Privacy**
   - API key, chat history, dan project context disimpan lokal.
   - Jangan kirim data ke server GASKEUN pada MVP.

6. **AI Provider Agnostic**
   - Jangan hardcode satu provider.
   - Gunakan interface adapter agar Gemini/OpenAI/OpenRouter/local model bisa diganti.

7. **Document Every Decision**
   - Keputusan teknis penting harus dicatat di `docs/DECISIONS.md`.

8. **Update TASK.md**
   - Setiap implementasi harus menambah/mengubah checklist dan log di `TASK.md`.

## 4. Must Read Before Coding
Sebelum menulis kode, agent wajib membaca:
1. `docs/PRD.md`
2. `docs/AGENTS.md`
3. `docs/SKILL.md`
4. `docs/TASK.md`
5. `docs/ARCHITECTURE.md` jika sudah ada
6. `docs/DECISIONS.md` jika sudah ada

## 5. Required Working Flow
Setiap agent harus bekerja dengan pola:

1. Baca PRD dan TASK.
2. Identifikasi phase aktif.
3. Pilih task kecil dari checklist.
4. Implementasi minimal.
5. Jalankan test/lint/build.
6. Update TASK.md:
   - status
   - tanggal
   - file yang berubah
   - catatan
   - blocker
7. Jangan lompat phase tanpa alasan.

## 6. Coding Style
- Bahasa utama: TypeScript.
- UI: React + Tailwind.
- Package manager: pnpm.
- Gunakan strict typing.
- Hindari `any` kecuali sangat diperlukan dan diberi komentar.
- Nama fungsi harus jelas.
- Gunakan folder berdasarkan domain, bukan berdasarkan tipe umum saja.

Contoh:
```text
src/providers/
src/context/
src/patch/
src/storage/
src/sidebar/
src/content/
src/background/
```

## 7. Required Interfaces

### AI Provider Interface
```ts
export interface AIProvider {
  id: string;
  name: string;
  generateText(input: GenerateTextInput): Promise<GenerateTextResult>;
}
```

### Context Engine Interface
```ts
export interface ProjectContext {
  projectId: string;
  activeFileName?: string;
  activeFileContent?: string;
  selectedText?: string;
  chatSummary?: string;
}
```

### Patch Proposal Interface
```ts
export interface PatchProposal {
  id: string;
  targetFile: string;
  originalContent?: string;
  proposedContent: string;
  explanation: string;
  riskLevel: "low" | "medium" | "high";
}
```

## 8. Forbidden Actions
Agent tidak boleh:
- Menambahkan backend server tanpa diminta dalam phase.
- Menambahkan payment/subscription pada MVP.
- Mengirim source code user ke server pihak GASKEUN.
- Menyimpan API key di plain log.
- Membuat autonomous apply sebagai default.
- Mengubah semua arsitektur tanpa update PRD/DECISIONS.
- Menambah dependency besar tanpa alasan jelas.
- Membuat scraping agresif yang rentan terhadap perubahan DOM.

## 9. Checkpoint Rule
Setiap phase harus punya checkpoint:
- Build pass.
- Manual test pass.
- TASK.md updated.
- Known issue documented.
- Next step jelas.

## 10. Prompt Contract for AI Coding Tools
Saat melanjutkan pekerjaan di tool berbeda, gunakan prompt ini:

```text
You are continuing the GASKEUN project. Before coding, read docs/PRD.md, docs/AGENTS.md, docs/SKILL.md, and docs/TASK.md. Follow the active phase in TASK.md. Do not skip phases. Keep the architecture modular. Update TASK.md after implementation. Do not add new permissions or backend services unless explicitly required by the current task.
```

## 11. Output Format for Implementation Notes
Setiap agent wajib menulis catatan ringkas:

```md
## Implementation Note — YYYY-MM-DD
### Task
- [TASK-ID] task name

### Files Changed
- path/file.ts

### What Changed
- explanation

### Test Result
- build:
- lint:
- manual:

### Risk / Follow-up
- note
```

## 12. Active Product Constraint
GASKEUN phase awal adalah **developer assistant**, bukan full autonomous builder. Fokus:
1. Sidebar muncul.
2. Chat jalan.
3. Context terbaca.
4. Patch bisa direview.
5. User aman.
