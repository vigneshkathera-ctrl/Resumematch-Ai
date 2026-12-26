import { useEffect, useRef, useState, type ReactNode } from "react";
import { AlertCircle, Check, Copy, LoaderCircle, X } from "lucide-react";
export function Brand() {
  return (
    <>
      <span className="brand-mark" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
          <path
            d="M3 8V3h5m4 0h5v5m0 4v5h-5m-4 0H3v-5m4-2 2 2 4-4"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span>
        ResumeMatch<span className="brand-dot">.</span>
      </span>
    </>
  );
}
export function Notice({
  title,
  children,
  dismiss,
}: {
  title?: string;
  children: ReactNode;
  dismiss?: () => void;
}) {
  return (
    <div className="notice" role="alert">
      <AlertCircle size={17} />
      <div>
        {title && <strong>{title}</strong>}
        <div>{children}</div>
      </div>
      {dismiss && (
        <button
          type="button"
          className="icon-button"
          aria-label="Dismiss message"
          onClick={dismiss}
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
export function Pending({ children }: { children: ReactNode }) {
  return (
    <div className="pending" role="status">
      <LoaderCircle size={19} className="spinner" />
      {children}
    </div>
  );
}
export function CopyButton({
  text,
  label = "Copy",
  description,
}: {
  text: string;
  label?: string;
  description?: string;
}) {
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  return (
    <button
      type="button"
      className="text-button compact no-print"
      title={description || label}
      aria-label={description || label}
      onClick={async () => {
        if (timer.current) clearTimeout(timer.current);
        try {
          await navigator.clipboard.writeText(text);
          setStatus("Copied");
        } catch {
          setStatus("Copy failed");
        }
        timer.current = setTimeout(() => setStatus(""), 2400);
      }}
    >
      {status === "Copied" ? <Check size={14} /> : <Copy size={14} />}
      <span aria-live="polite">{status || label}</span>
    </button>
  );
}
export function ConfirmDialog({
  open,
  title,
  children,
  working,
  onCancel,
  onConfirm,
}: {
  open: boolean;
  title: string;
  children: ReactNode;
  working: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = dialog.current;
    if (open && !node?.open) node?.showModal();
    else if (!open && node?.open) node.close();
  }, [open]);
  return (
    <dialog
      ref={dialog}
      className="confirm no-print"
      aria-labelledby="confirm-title"
      onCancel={(e) => {
        e.preventDefault();
        if (!working) onCancel();
      }}
    >
      <p className="eyebrow">
        <span className="marker" /> Confirm deletion
      </p>
      <h2 id="confirm-title">{title}</h2>
      <p>{children}</p>
      <div className="button-row">
        <button
          className="button outline"
          autoFocus
          disabled={working}
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          className="button primary"
          disabled={working}
          onClick={onConfirm}
        >
          {working ? "Deleting…" : "Delete report"}
        </button>
      </div>
    </dialog>
  );
}
