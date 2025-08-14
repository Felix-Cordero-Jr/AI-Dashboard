// src/components/SupportLinks.jsx
import Link from 'next/link';

const LINKS = [
  { href: '/privacy-policy', title: 'Privacy Policy', body: 'How we handle your data.' },
  { href: '/terms-of-service', title: 'Terms of Service', body: 'Your agreement with us.' },
  { href: '/help', title: 'Help / FAQ', body: 'Browse common questions.' },
  { href: '/', title: 'Start a Chat', body: 'Talk to the assistant now.' },
];

export default function SupportLinks() {
  return (
    <div className="card">
      <div className="card-header fw-semibold">Quick Links</div>
      <div className="card-body">
        <div className="row g-3">
          {LINKS.map((item) => (
            <div className="col-12" key={item.href}>
              <div className="card shadow-sm h-100">
                <div className="card-body d-flex justify-content-between align-items-center">
                  <div>
                    <div className="fw-semibold">{item.title}</div>
                    <div className="text-muted small">{item.body}</div>
                  </div>
                  <Link href={item.href} className="btn btn-outline-primary">Open</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
