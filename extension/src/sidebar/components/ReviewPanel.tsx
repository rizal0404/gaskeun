import type { PatchProposal, UndoBufferEntry } from "../../review/types";

interface ReviewPanelProps {
  proposal?: PatchProposal;
  undoEntry?: UndoBufferEntry;
  onApply: () => void;
  onReject: () => void;
  onLoadSample: () => void;
}

export function ReviewPanel({ proposal, undoEntry, onApply, onReject, onLoadSample }: ReviewPanelProps) {
  if (!proposal) {
    return (
      <section className="gaskeun-card gaskeun-review-card">
        <div className="gaskeun-section-heading">
          <div>
            <h2>Review Mode</h2>
            <p>Patch dari AI akan muncul di sini sebelum di-apply.</p>
          </div>
          <span className="gaskeun-risk gaskeun-risk-low">safe preview</span>
        </div>

        <div className="gaskeun-empty-state">
          Belum ada patch proposal. Minta AI membalas dalam format JSON patch proposal, atau klik sample untuk test UI.
        </div>

        <div className="gaskeun-review-actions">
          <button type="button" className="gaskeun-secondary-button" onClick={onLoadSample}>Load sample patch</button>
        </div>
      </section>
    );
  }

  return (
    <section className="gaskeun-card gaskeun-review-card">
      <div className="gaskeun-section-heading">
        <div>
          <h2>Review Patch</h2>
          <p>{proposal.title}</p>
        </div>
        <span className={`gaskeun-risk gaskeun-risk-${proposal.risk}`}>{proposal.risk} risk</span>
      </div>

      {proposal.rationale ? <p className="gaskeun-review-rationale">{proposal.rationale}</p> : null}

      <div className="gaskeun-diff-list">
        {proposal.files.map((file) => (
          <article className="gaskeun-diff-file" key={file.path}>
            <div className="gaskeun-diff-file-header">
              <strong>{file.path}</strong>
              {file.summary ? <span>{file.summary}</span> : null}
            </div>
            {file.before ? (
              <pre className="gaskeun-diff-before"><code>{file.before}</code></pre>
            ) : null}
            <pre className="gaskeun-diff-after"><code>{file.after}</code></pre>
          </article>
        ))}
      </div>

      {undoEntry ? <p className="gaskeun-save-status">Patch dicatat ke undo buffer: {undoEntry.id}</p> : null}

      <div className="gaskeun-review-actions">
        <button type="button" className="gaskeun-secondary-button" onClick={onReject}>Reject</button>
        <button type="button" onClick={onApply}>Apply consciously</button>
      </div>
    </section>
  );
}
