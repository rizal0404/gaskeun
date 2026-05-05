# ARCHITECTURE.md — GASKEUN

## 1. High-Level Architecture

```text
User
 ↓
Chrome Browser
 ↓
GASKEUN Chrome Extension
 ├─ Content Script
 ├─ Sidebar UI
 ├─ Background Service Worker
 ├─ Storage Layer
 ├─ AI Provider Layer
 ├─ Context Engine
 └─ Patch Engine
 ↓
Google Apps Script Editor
 ↓
Google Workspace / Apps Script Project
```

## 2. Runtime Components

### Content Script
Responsibilities:
- Detect `script.google.com`.
- Inject sidebar mount point.
- Read editor context through adapter.
- Communicate with sidebar and background.

### Sidebar UI
Responsibilities:
- Chat interface.
- Settings.
- Provider selection.
- Context toggle.
- Patch review.
- Checkpoint panel.

### Background Service Worker
Responsibilities:
- Runtime messaging.
- Provider request coordination if needed.
- Extension lifecycle.

### Storage Layer
Responsibilities:
- Local settings.
- API key.
- Chat history.
- Project memory.
- Undo buffer.

### AI Provider Layer
Responsibilities:
- Normalize requests to AI providers.
- Return normalized responses.
- Hide provider-specific implementation.

### Context Engine
Responsibilities:
- Identify project ID.
- Read active file.
- Sanitize secrets.
- Build prompt envelope.

### Patch Engine
Responsibilities:
- Parse structured patch.
- Show diff.
- Apply only after user approval.
- Maintain undo buffer.

## 3. Communication Flow

```text
Sidebar UI
 → asks content script for context
 → context script returns active file context
 → sidebar builds prompt envelope
 → provider adapter sends request
 → AI response returned
 → if text: render chat
 → if patch: send to review panel
 → if approved: apply via adapter
```

## 4. MVP Integration Strategy
Phase awal menggunakan DOM/content-script adapter karena paling cepat untuk validasi.

Phase lanjutan harus menilai:
- Apps Script API
- clasp bridge
- OAuth implications
- reliability compared to DOM adapter
