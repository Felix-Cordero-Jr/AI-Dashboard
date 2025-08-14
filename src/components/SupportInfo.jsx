// src/components/SupportInfo.jsx
export default function SupportInfo() {
  return (
    <div className="card">
      <div className="card-header fw-semibold">Support Info</div>
      <div className="card-body">
        <div className="d-flex flex-column gap-3">
          <div className="d-flex align-items-start gap-3">
            <div className="rounded-circle bg-light border d-flex align-items-center justify-content-center" style={{width:40, height:40}}>
              <span className="fw-semibold">H</span>
            </div>
            <div>
              <div className="fw-semibold">Hours</div>
              <div className="text-muted small">Mon–Fri, 9:00–18:00 (local time)</div>
            </div>
          </div>

          <div className="d-flex align-items-start gap-3">
            <div className="rounded-circle bg-light border d-flex align-items-center justify-content-center" style={{width:40, height:40}}>
              <span className="fw-semibold">SLA</span>
            </div>
            <div>
              <div className="fw-semibold">Typical Response</div>
              <div className="text-muted small">Under 24 hours; urgent issues prioritized.</div>
            </div>
          </div>

          <div className="d-flex align-items-start gap-3">
            <div className="rounded-circle bg-light border d-flex align-items-center justify-content-center" style={{width:40, height:40}}>
              <span className="fw-semibold">🔔</span>
            </div>
            <div>
              <div className="fw-semibold">Status</div>
              <div className="text-muted small">All systems operational.</div>
            </div>
          </div>

          <div className="border-top pt-3">
            <div className="fw-semibold mb-1">Other Channels</div>
            <div className="d-flex flex-wrap gap-2">
              <a className="btn btn-outline-secondary btn-sm" href="mailto:support@example.com">Email</a>
              <a className="btn btn-outline-secondary btn-sm" href="https://status.example.com">Status Page</a>
              <a className="btn btn-outline-secondary btn-sm" href="/help">Help Center</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
