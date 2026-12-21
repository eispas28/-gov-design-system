import React from "react";

/**
 * FileUpload — dashed dropzone (click or drag) with a file list.
 * `files`: [{name, size, progress (0-100), status: "uploading"|"done"|"error"}].
 * Visual recreation — wire onSelect/onRemove to your own handlers.
 */
export function FileUpload({ files = [], hint = "PDF, JPG or PNG · up to 25MB", onSelect, onRemove, className = "", style = {} }) {
  const [drag, setDrag] = React.useState(false);
  const inputRef = React.useRef(null);
  const hintId = React.useRef(`ax-upload-${Math.random().toString(36).slice(2, 9)}`).current;
  return (
    <div className={`ax-upload ${className}`} style={{ display: "flex", flexDirection: "column", gap: "0.875rem", fontFamily: "var(--ax-font-base)", ...style }}>
      <label
        className="ax-upload-zone"
        role="button" tabIndex={0} aria-describedby={hintId}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); inputRef.current && inputRef.current.click(); } }}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); onSelect && onSelect(e.dataTransfer.files); }}
        style={{
          display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--ax-space-2)", textAlign: "center",
          padding: "1.75rem var(--ax-space-5)", borderRadius: "var(--ax-radius-xl)", cursor: "pointer",
          background: "var(--ax-gray-25)",
          outline: `${drag ? 2 : 1}px dashed ${drag ? "var(--ax-sea-depths)" : "var(--ax-border-strong)"}`,
          outlineOffset: -1,
        }}>
        <span aria-hidden="true" style={{ width: "2.75rem", height: "2.75rem", borderRadius: "50%", background: "var(--ax-teal-50)", color: "var(--ax-sea-depths)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "var(--ax-text-xl)" }}>
          <i className="bi bi-cloud-arrow-up" />
        </span>
        <div style={{ fontSize: "var(--ax-text-sm)" }}>
          <span style={{ color: "var(--ax-sea-depths)", fontWeight: 600 }}>Click to upload</span>
          <span style={{ color: "var(--ax-text-tertiary)" }}> or drag and drop</span>
        </div>
        <div id={hintId} style={{ fontSize: "var(--ax-text-xs)", color: "var(--ax-text-tertiary)" }}>{hint}</div>
        <input ref={inputRef} type="file" multiple hidden tabIndex={-1} onChange={(e) => onSelect && onSelect(e.target.files)} />
      </label>

      {files.map((f, i) => {
        const err = f.status === "error";
        const done = f.status === "done";
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: "var(--ax-space-3)", padding: "var(--ax-space-3) 0.875rem", border: `1px solid ${err ? "var(--ax-border-error)" : "var(--ax-border-subtle)"}`, borderRadius: "var(--ax-radius-md)", background: "var(--ax-surface-card)" }}>
            <i className="bi bi-file-earmark-pdf-fill" style={{ color: "var(--ax-danger-600)", fontSize: "var(--ax-h4)", flexShrink: 0 }} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "0.625rem" }}>
                <span style={{ fontSize: "var(--ax-text-sm)", fontWeight: 500, color: "var(--ax-text-primary)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{f.name}</span>
                <span style={{ fontSize: "var(--ax-text-xs)", color: err ? "var(--ax-danger-600)" : "var(--ax-text-tertiary)", flexShrink: 0 }}>{err ? "Upload failed" : done ? f.size : `${f.progress || 0}%`}</span>
              </div>
              {!done && !err ? (
                <div style={{ marginTop: "var(--ax-space-1-5)", height: "0.375rem", background: "var(--ax-gray-200)", borderRadius: "var(--ax-radius-full)", overflow: "hidden" }}>
                  <div style={{ width: `${f.progress || 0}%`, height: "100%", background: "var(--ax-sea-depths)", borderRadius: "var(--ax-radius-full)" }} />
                </div>
              ) : <div style={{ fontSize: "var(--ax-text-xs)", color: "var(--ax-text-tertiary)", marginTop: "var(--ax-space-0-5)" }}>{f.size}</div>}
            </div>
            {done ? <i className="bi bi-check-circle-fill" style={{ color: "var(--ax-success-600)", fontSize: "var(--ax-text-lg)" }} /> : null}
            <button onClick={() => onRemove && onRemove(i)} aria-label="Remove file" style={{ border: "none", background: "transparent", color: "var(--ax-icon-close)", cursor: "pointer", padding: "var(--ax-space-0-5)" }}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
            </button>
          </div>
        );
      })}
    </div>
  );
}
