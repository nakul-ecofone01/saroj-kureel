"use client";

import React from "react";

export function Stamp({
  value,
  labels,
  className = "",
}: {
  value: string;
  labels?: Record<string, string>;
  className?: string;
}) {
  const label = labels ? labels[value] || value : value;
  return <span className={`stamp st-${value} ${className}`.trim()}>{label}</span>;
}

export function PageHead({
  eyebrow,
  title,
  sub,
}: {
  eyebrow: string;
  title: string;
  sub?: string;
}) {
  return (
    <header>
      <div className="eyebrow">{eyebrow}</div>
      <h1 className="pagetitle">{title}</h1>
      {sub ? <p className="pagesub">{sub}</p> : null}
      <div className="pagerule" />
    </header>
  );
}

export function Sheet({
  title,
  onClose,
  children,
  footer,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  return (
    <div
      className="overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="sheet" role="dialog" aria-modal="true" aria-label={title}>
        <div className="sheet-h">
          <h3>{title}</h3>
          <button type="button" className="x" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <div className="sheet-b">{children}</div>
        {footer ? <div className="sheet-f">{footer}</div> : null}
      </div>
    </div>
  );
}

export function Empty({ big, small }: { big: string; small: string }) {
  return (
    <div className="empty">
      <div className="big">{big}</div>
      <div>{small}</div>
    </div>
  );
}

export function Toast({ text }: { text: string }) {
  if (!text) return null;
  return (
    <div className="toast" role="status" aria-live="polite">
      {text}
    </div>
  );
}
