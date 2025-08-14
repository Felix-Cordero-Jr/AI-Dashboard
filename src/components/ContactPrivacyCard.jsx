// src/components/ContactPrivacyCard.jsx
export default function ContactPrivacyCard() {
  return (
    <div className="card">
      <div className="card-header fw-semibold">Privacy Contact</div>
      <div className="card-body">
        <div className="mb-2">
          <div className="fw-semibold">Data Protection Officer</div>
          <div className="text-muted small">privacy@example.com</div>
        </div>
        <div className="mb-2">
          <div className="fw-semibold">Mailing Address</div>
          <div className="text-muted small">
            123 Privacy Ave, Suite 42<br />Metro City, 10001
          </div>
        </div>
        <a href="mailto:privacy@example.com" className="btn btn-outline-primary w-100">
          Email the DPO
        </a>
      </div>
    </div>
  );
}
