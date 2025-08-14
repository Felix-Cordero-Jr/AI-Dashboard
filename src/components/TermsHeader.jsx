// src/components/TermsHeader.jsx
import { formatTermsDate } from '@/lib/termsUtils';

export default function TermsHeader({ title, effectiveDate, version }) {
  return (
    <div className="mb-3">
      <h1 className="h3 mb-1">{title}</h1>
      <div className="d-flex align-items-center flex-wrap gap-2">
        <span className="text-muted">Please read these terms carefully.</span>
        {effectiveDate && (
          <span className="badge text-bg-light border">
            Effective: {formatTermsDate(effectiveDate)}
          </span>
        )}
        {version && <span className="badge text-bg-light border">Version: {version}</span>}
      </div>
    </div>
  );
}
