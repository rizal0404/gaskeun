import { useEffect, useState } from "react";
import { getProvider } from "../providers/registry";
import { buildPromptEnvelope } from "../context/prompt-builder";
import {
  defaultSettings,
  loadSettings,
  type GaskeunSettings
} from "../storage/settings";
import { ChatPanel } from "./components/ChatPanel";
import { ReviewPanel } from "./components/ReviewPanel";
import { applyPatchProposalPlaceholder } from "../review/apply-adapter";
import { parsePatchProposal } from "../review/parser";
import type { PatchProposal, UndoBufferEntry } from "../review/types";
import type { ChatMessage, UserFacingError } from "./types";
import type { GaskeunMessageResponse } from "../shared/messages";
import "./styles.css";

export function App() {
  const [settings, setSettings] = useState<GaskeunSettings>(defaultSettings);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<UserFacingError | undefined>();
  const [patchProposal, setPatchProposal] = useState<PatchProposal | undefined>();
  const [undoEntry, setUndoEntry] = useState<UndoBufferEntry | undefined>();

  useEffect(() => {
    loadSettings().then(setSettings).catch(() => undefined);
  }, []);

  const handleSubmitPrompt = async () => {
    const trimmedPrompt = prompt.trim();

    if (!trimmedPrompt || isLoading) {
      return;
    }

    if (!settings.apiKey.trim()) {
      setError({
        userMessage: "API key belum diisi.",
        technicalMessage: "Missing provider API key in local settings.",
        canRetry: true
      });
      return;
    }

    const provider = getProvider(settings.providerId);

    if (!provider) {
      setError({
        userMessage: "Provider tidak tersedia.",
        technicalMessage: `Unknown provider: ${settings.providerId}`,
        canRetry: false
      });
      return;
    }

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: trimmedPrompt
    };

    setMessages((currentMessages) => [...currentMessages, userMessage]);
    setPrompt("");
    setIsLoading(true);
    setError(undefined);

    try {
      const contextResponse = settings.includeContext
        ? await chrome.runtime.sendMessage({ type: "GASKEUN_READ_CONTEXT", source: "sidebar" }) as GaskeunMessageResponse
        : undefined;
      const promptEnvelope = buildPromptEnvelope({
        prompt: trimmedPrompt,
        includeContext: settings.includeContext,
        context: contextResponse?.context
      });

      const result = await provider.generateText({
        prompt: promptEnvelope,
        apiKey: settings.apiKey,
        model: settings.model,
        baseUrl: settings.baseUrl,
        endpointPath: settings.endpointPath
      });

      setMessages((currentMessages) => [
        ...currentMessages,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: result.text
        }
      ]);
      setPatchProposal(parsePatchProposal(result.text));
      setUndoEntry(undefined);
    } catch (providerError) {
      setError({
        userMessage: "Gagal menghubungi AI provider. Periksa API key atau koneksi.",
        technicalMessage: providerError instanceof Error ? providerError.message : "Unknown provider error",
        canRetry: true
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleApplyPatch = async () => {
    if (!patchProposal) {
      return;
    }

    const entry = await applyPatchProposalPlaceholder(patchProposal);
    setUndoEntry(entry);
  };

  const handleRejectPatch = () => {
    setPatchProposal(undefined);
    setUndoEntry(undefined);
  };

  const handleLoadSamplePatch = () => {
    setPatchProposal({
      title: "Sample Code.gs patch",
      risk: "low",
      rationale: "Contoh proposal aman untuk mengetes Review Mode tanpa mengubah file Apps Script.",
      files: [
        {
          path: "Code.gs",
          summary: "Ubah doGet agar mengembalikan HTML sederhana.",
          before: "function doGet() {\n  return HtmlService.createHtmlOutput('Hello');\n}",
          after: "function doGet() {\n  return HtmlService.createHtmlOutput('<h1>Hello from GASKEUN</h1>');\n}"
        }
      ]
    });
    setUndoEntry(undefined);
  };

  const handleInsertSnippet = (snippet: string) => {
    setPrompt((currentPrompt) => currentPrompt ? `${currentPrompt}\n\n${snippet}` : snippet);
  };

  const handleReplacePrompt = (snippet: string) => {
    setPrompt(snippet);
  };

  return (
    <main className="gaskeun-shell">
      <header className="gaskeun-header">
        <h1><span>G</span>ASKEUN</h1>
        <div className="gaskeun-header-actions">
          <button type="button" className="gaskeun-upgrade-button">?? <span>Upgrade</span></button>
          <button type="button" className="gaskeun-credit-badge">? <span>7.7k</span></button>
          <button type="button" className="gaskeun-icon-button" title="Template Library">?</button>
          <button type="button" className="gaskeun-icon-button" title="Clear Chat">?</button>
        </div>
      </header>

      <nav className="gaskeun-tabs" aria-label="GASKEUN sections">
        <button type="button" className="is-active">AI Chat</button>
        <button type="button">Database</button>
        <button type="button">Integration</button>
      </nav>

      <ChatPanel
        messages={messages}
        prompt={prompt}
        isLoading={isLoading}
        error={error}
        onPromptChange={setPrompt}
        onInsertSnippet={handleInsertSnippet}
        onReplacePrompt={handleReplacePrompt}
        onSubmit={handleSubmitPrompt}
      />

      <ReviewPanel
        proposal={patchProposal}
        undoEntry={undoEntry}
        onApply={handleApplyPatch}
        onReject={handleRejectPatch}
        onLoadSample={handleLoadSamplePatch}
      />
    </main>
  );
}
