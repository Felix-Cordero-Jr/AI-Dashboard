// src/components/DownloadTermsButton.jsx
'use client';

export default function DownloadTermsButton() {
  return (
    <button className="btn btn-secondary w-100" onClick={() => window.print()}>
      Download / Save as PDF
    </button>
  );
}
