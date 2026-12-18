import { useEffect, useRef } from "react";

const ConfirmModal = ({ title, children, confirmLabel, danger, busy, onConfirm, onCancel }) => {
  const cancelRef = useRef(null);
  useEffect(() => {
    cancelRef.current?.focus();
    const keydown = (event) => {
      if (event.key === "Escape" && !busy) onCancel();
    };
    document.addEventListener("keydown", keydown);
    return () => document.removeEventListener("keydown", keydown);
  }, [busy, onCancel]);

  return (
    <div className="sad-overlay" onClick={() => !busy && onCancel()}>
      <div className="sad-modal sad-modal-sm" role="dialog" aria-modal="true"
        aria-labelledby="dashboard-confirm-title" onClick={(event) => event.stopPropagation()}>
        <div className="sad-modal-header">
          <h5 id="dashboard-confirm-title">{title}</h5>
          <button type="button" className="sad-modal-close" onClick={onCancel} disabled={busy} aria-label="Close">
            <i className="bi bi-x-lg" />
          </button>
        </div>
        <div className="sad-modal-body" style={{ textAlign: "center" }}>
          <p>{children}</p>
          <div className="d-flex gap-2 mt-3" style={{ justifyContent: "center" }}>
            <button type="button" className="sad-btn-create" onClick={onConfirm} disabled={busy}
              style={danger ? { background: "#dc2626" } : undefined}>
              {busy ? "Please wait..." : confirmLabel}
            </button>
            <button type="button" ref={cancelRef} className="sad-btn-create" onClick={onCancel}
              disabled={busy} style={{ background: "#f3f4f6", color: "#374151" }}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default ConfirmModal;
