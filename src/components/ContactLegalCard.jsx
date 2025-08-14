// src/components/ContactLegalCard.jsx
export default function ContactLegalCard() {
  return (
    <div className="card">
      <div className="card-header fw-semibold">Legal Contact</div>
      <div className="card-body">
        <div className="mb-2">
          <div className="fw-semibold">Legal Team</div>
          <div className="text-muted small">legal@example.com</div>
        </div>
        <div className="mb-2">
          <div className="fw-semibold">Mailing Address</div>
          <div className="text-muted small">
            456 Legal Way, Floor 5<br />Metro City, 10001
          </div>
        </div>
        <a href="mailto:legal@example.com" className="btn btn-outline-primary w-100">
          Email Legal
        </a>
      </div>
    </div>
  );
}
