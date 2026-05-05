# DECISIONS.md — GASKEUN Technical Decision Log

## Decision Log Format

```md
## YYYY-MM-DD — Decision Title
Status: Proposed / Accepted / Rejected / Superseded

### Context
Why decision is needed.

### Decision
What is decided.

### Consequence
Trade-off and impact.
```

## 2026-05-05 — Use Phase-Based Modular Development
Status: Accepted

### Context
GASKEUN berisiko terlalu luas jika langsung dibuat seperti OKEGAS penuh.

### Decision
Development dibagi menjadi Phase 0 sampai Phase 8. Setiap phase harus punya exit criteria.

### Consequence
Lebih lambat di awal, tetapi lebih aman, terukur, dan mudah dilanjutkan oleh AI coding tools berbeda.

---

## 2026-05-05 — Use Local-First Storage for MVP
Status: Accepted

### Context
User code dan API key sensitif.

### Decision
MVP menyimpan setting, API key, chat history, dan project memory di browser lokal menggunakan extension storage.

### Consequence
Privasi lebih baik. Namun sinkronisasi lintas device belum tersedia.

---

## 2026-05-05 — Review Mode Before Autonomous Mode
Status: Accepted

### Context
AI bisa menghasilkan kode salah dan merusak project Apps Script.

### Decision
MVP wajib menggunakan review mode. Autonomous apply tidak dibuat pada fase awal.

### Consequence
Lebih aman untuk user non-IT dan project kerja.
