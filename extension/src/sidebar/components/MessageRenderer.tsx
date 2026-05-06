import { useState } from "react";

interface MessageRendererProps {
  content: string;
  onInsertSnippet: (snippet: string) => void;
  onReplacePrompt: (snippet: string) => void;
}

type Segment = { type: "text"; value: string } | { type: "code"; value: string; language: string };

export function MessageRenderer({ content, onInsertSnippet, onReplacePrompt }: MessageRendererProps) {
  return (
    <div className="gaskeun-rich-response">
      {splitSegments(content).map((segment, index) => segment.type === "code" ? (
        <CodeSnippet
          key={`${segment.type}-${index}`}
          language={segment.language}
          code={segment.value}
          onInsertSnippet={onInsertSnippet}
          onReplacePrompt={onReplacePrompt}
        />
      ) : (
        <RichText key={`${segment.type}-${index}`} text={segment.value} />
      ))}
    </div>
  );
}

function CodeSnippet({ language, code, onInsertSnippet, onReplacePrompt }: { language: string; code: string; onInsertSnippet: (snippet: string) => void; onReplacePrompt: (snippet: string) => void }) {
  const [isHidden, setIsHidden] = useState(false);

  if (isHidden) {
    return <button type="button" className="gaskeun-inline-button" onClick={() => setIsHidden(false)}>Show snippet</button>;
  }

  return (
    <section className="gaskeun-code-snippet">
      <header>
        <span>‹› {language || "code"}</span>
        <div>
          <button type="button" onClick={() => navigator.clipboard.writeText(code).catch(() => undefined)}>Copy</button>
          <button type="button" onClick={() => onInsertSnippet(code)}>Insert</button>
          <button type="button" onClick={() => onReplacePrompt(code)}>Replace</button>
          <button type="button" onClick={() => setIsHidden(true)}>Hide</button>
        </div>
      </header>
      <pre><code>{code}</code></pre>
    </section>
  );
}

function RichText({ text }: { text: string }) {
  return <div className="gaskeun-rich-text">{text.split("\n").map((line, index) => renderLine(line, index))}</div>;
}

function renderLine(line: string, index: number) {
  const trimmed = line.trim();

  if (!trimmed) {
    return <br key={index} />;
  }

  if (/^#{1,3}\s/.test(trimmed) || /^[A-Z][\w\s]+:$/.test(trimmed)) {
    return <h3 key={index}>{renderInline(trimmed.replace(/^#{1,3}\s/, "").replace(/:$/, ""))}</h3>;
  }

  if (/^[-*]\s+/.test(trimmed)) {
    return <p className="gaskeun-list-line" key={index}>• {renderInline(trimmed.replace(/^[-*]\s+/, ""))}</p>;
  }

  if (/^\d+\.\s+/.test(trimmed)) {
    return <p className="gaskeun-list-line" key={index}>{renderInline(trimmed)}</p>;
  }

  return <p key={index}>{renderInline(trimmed)}</p>;
}

function renderInline(value: string) {
  const parts = value.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).filter(Boolean);
  return parts.map((part, index) => {
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code className="gaskeun-inline-code" key={index}>{part.slice(1, -1)}</code>;
    }

    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }

    return <span key={index}>{highlightTerms(part)}</span>;
  });
}

function highlightTerms(value: string) {
  const parts = value.split(/(\b[\w-]+\.(?:gs|html|js|json)\b|\b[A-Z][A-Za-z0-9_]*(?:Sheet|Table|DB|Database|Log)\b|\b(?:doGet|doPost|onOpen|SpreadsheetApp|HtmlService|PropertiesService|UrlFetchApp)\b)/g);
  return parts.map((part, index) => /\.(gs|html|js|json)$|Sheet|Table|DB|Database|Log|doGet|doPost|onOpen|SpreadsheetApp|HtmlService|PropertiesService|UrlFetchApp/.test(part)
    ? <mark key={index}>{part}</mark>
    : part);
}

function splitSegments(content: string): Segment[] {
  const segments: Segment[] = [];
  const pattern = /```(\w+)?\n([\s\S]*?)```/g;
  let cursor = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(content))) {
    if (match.index > cursor) {
      segments.push({ type: "text", value: content.slice(cursor, match.index) });
    }

    segments.push({ type: "code", language: match[1] || "code", value: match[2].trim() });
    cursor = pattern.lastIndex;
  }

  if (cursor < content.length) {
    segments.push({ type: "text", value: content.slice(cursor) });
  }

  return segments;
}


