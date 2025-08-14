// src/components/CommandsPanel.jsx
'use client';

import Link from 'next/link';

export default function CommandsPanel({ onReset }) {
  return (
    <div className="card mb-3">
      <div className="card-header fw-semibold">Commands</div>
      <div className="card-body d-grid gap-2">
        <button className="btn btn-outline-secondary" onClick={onReset}>
          Reset Chat
        </button>
        <Link href="/help" className="btn btn-outline-secondary">
          Help
        </Link>
        <Link href="/contact-support" className="btn btn-outline-secondary">
          Contact Support
        </Link>
      </div>
    </div>
  );
}
