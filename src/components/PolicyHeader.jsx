// src/components/PolicyHeader.jsx
import { formatPolicyDate } from '@/lib/policyUtils';

export default function PolicyHeader({ title, lastUpdated }) {
  return (
    <div className="mb-3">
      <h1 className="h3 mb-1">{title}</h1>
      <div className="d-flex align-items-center gap-2">
        <span className="text-muted">Our commitment to your privacy.</span>
        {lastUpdated && (
          <span className="badge text-bg-light border">
            Last updated: {formatPolicyDate(lastUpdated)}
          </span>
        )}
      </div>
    </div>
  );
}
