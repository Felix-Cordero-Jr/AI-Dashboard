// src/components/DownloadPolicyButton.jsx
'use client';

export default function DownloadPolicyButton() {
  const onDownload = () => {
    // Use the browser's Print dialog so users can "Save as PDF"
    window.print();
  };

  return (
    <button className="btn btn-secondary w-100" onClick={onDownload}>
      Download / Save as PDF
    </button>
  );
}
