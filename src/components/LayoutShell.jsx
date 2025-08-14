// src/components/LayoutShell.jsx
import StatusIndicator from './StatusIndicator';

export default function LayoutShell({ children, sidebar }) {
  return (
    <div className="container py-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div className="d-flex align-items-center gap-2">
          <div className="rounded-circle bg-dark text-white d-flex align-items-center justify-content-center" style={{ width: 36, height: 36 }}>
            <span className="fw-bold">A</span>
          </div>
          <h5 className="mb-0">Ace – AI Support</h5>
        </div>
        <StatusIndicator />
      </div>

      {/* Content */}
      <div className="row g-4">
        <div className="col-lg-8">{children}</div>
        <div className="col-lg-4">{sidebar}</div>
      </div>

      {/* Footer */}
      <div className="mt-4 d-flex justify-content-between align-items-center small text-muted">
        <div>Powered by Google Vertex AI</div>
        <div className="d-flex gap-3">
          <a className="text-muted text-decoration-none" href="/privacy-policy">Privacy Policy</a>
          <a className="text-muted text-decoration-none" href="/terms-of-service">Terms of Service</a>
        </div>
      </div>
    </div>
  );
}
