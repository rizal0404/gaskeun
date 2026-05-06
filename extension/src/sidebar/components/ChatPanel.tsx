import type { FormEvent } from "react";
import type { ChatMessage, UserFacingError } from "../types";
import { MessageRenderer } from "./MessageRenderer";

interface ChatPanelProps {
  messages: ChatMessage[];
  prompt: string;
  isLoading: boolean;
  error?: UserFacingError;
  onPromptChange: (prompt: string) => void;
  onInsertSnippet: (snippet: string) => void;
  onReplacePrompt: (snippet: string) => void;
  onSubmit: () => void;
}

export function ChatPanel({ messages, prompt, isLoading, error, onPromptChange, onInsertSnippet, onReplacePrompt, onSubmit }: ChatPanelProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <section className="gaskeun-chat-card">
      <div className="gaskeun-messages" aria-live="polite">
        {messages.length === 0 ? (
          <div className="gaskeun-onboarding">
            <div className="gaskeun-onboarding-hero">
              <div className="gaskeun-onboarding-icon">?</div>
              <h3>Build Something Awesome</h3>
              <p>Make apps in GAS, simply by chatting with AI.</p>
            </div>

            <label className="gaskeun-onboarding-field">
              <span>? Frontend Stack</span>
              <select defaultValue="ai_choose">
                <option value="ai_choose">Let AI choose the stack</option>
                <option value="alpine_tailwind">Alpine.js + Tailwind CSS</option>
                <option value="vue_tailwind">Vue.js + Tailwind CSS</option>
                <option value="vanilla_pico">Vanilla JS + PicoCSS</option>
              </select>
            </label>

            <label className="gaskeun-onboarding-field">
              <span>? Design Skill</span>
              <select defaultValue="no_skill">
                <option value="no_skill">No Skill</option>
                <option value="modern">Modern UI</option>
                <option value="premium">Premium UI</option>
                <option value="minimal">Minimal UI</option>
              </select>
            </label>

            <div className="gaskeun-onboarding-grid">
              <button type="button" onClick={() => onPromptChange("Create a simple invoicing tool")}>? <span>Create a simple invoicing tool</span></button>
              <button type="button" onClick={() => onPromptChange("Build a contact form with smart validation")}>? <span>Build a contact form with smart validation</span></button>
            </div>

            <button type="button" className="gaskeun-link-db-button">? Link Database First</button>
          </div>
        ) : (
          messages.map((message) => (
            <article key={message.id} className={`gaskeun-message gaskeun-message-${message.role}`}>
              <span>{message.role === "user" ? "You" : "GASKEUN"}</span>
              {message.role === "assistant" ? (
                <MessageRenderer
                  content={message.content}
                  onInsertSnippet={onInsertSnippet}
                  onReplacePrompt={onReplacePrompt}
                />
              ) : (
                <p>{message.content}</p>
              )}
            </article>
          ))
        )}
      </div>

      {error ? (
        <div className="gaskeun-error" role="alert">
          <strong>{error.userMessage}</strong>
          <span>{error.technicalMessage}</span>
          {error.canRetry ? <small>Coba lagi setelah memeriksa setting provider.</small> : null}
        </div>
      ) : null}

      <form className="gaskeun-prompt-form" onSubmit={handleSubmit}>
        <div className="gaskeun-input-resize-handle"><span /></div>
        <div className="gaskeun-chat-toolbar">
          <button type="button" className="gaskeun-secondary-button">Publish</button>
          <button type="button" className="gaskeun-secondary-button">Deployments</button>
          <select aria-label="Chat mode" defaultValue="chat">
            <option value="chat">Chat Mode</option>
            <option value="review">Review Mode</option>
          </select>
        </div>
        <div className="gaskeun-input-row">
          <div className="gaskeun-prompt-wrap">
            <button type="button" className="gaskeun-attach-button" title="Attach Image">?</button>
            <textarea
              value={prompt}
              onChange={(event) => onPromptChange(event.target.value)}
              placeholder="Ask GASKEUN to build a prototype..."
              rows={2}
            />
            <button type="button" className="gaskeun-enhance-button" title="Enhance Prompt">?</button>
          </div>
          <button type="submit" disabled={isLoading || prompt.trim().length === 0}>
            {isLoading ? "..." : "?"}
          </button>
        </div>
      </form>
    </section>
  );
}
