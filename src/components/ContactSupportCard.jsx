// src/components/ContactSupportCard.jsx
import Link from 'next/link';

export default function ContactSupportCard() {
  return (
    <div className="card">
      <div className="card-body">
        <h5 className="card-title mb-2">Need more help?</h5>
        <p className="card-text text-muted">
          Can’t find what you’re looking for? Our team is happy to help.
        </p>
        <div className="d-flex gap-2">
          <Link href="/contact-support" className="btn btn-primary">Contact Support</Link>
          <a className="btn btn-outline-secondary" href="mailto:support@example.com">Email Us</a>
        </div>
      </div>
    </div>
  );
}
