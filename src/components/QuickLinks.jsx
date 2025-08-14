// src/components/QuickLinks.jsx
import Link from 'next/link';

export default function QuickLinks({ items }) {
  return (
    <div className="row g-3">
      {items.map((link, i) => (
        <div className="col-12" key={`${link.href}-${i}`}>
          <div className="card h-100 shadow-sm">
            <div className="card-body d-flex justify-content-between align-items-center">
              <div>
                <div className="fw-semibold">{link.title}</div>
                <div className="text-muted small">{link.body}</div>
              </div>
              <Link href={link.href} className="btn btn-outline-primary">
                Open
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
