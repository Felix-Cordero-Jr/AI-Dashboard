// src/components/PolicyToc.jsx
'use client';

export default function PolicyToc({ items = [] }) {
  const handleClick = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="card">
      <div className="card-header fw-semibold">Table of Contents</div>
      <div className="card-body">
        <div className="d-flex flex-column gap-2">
          {items.map((it) => (
            <a
              key={it.id}
              href={`#${it.id}`}
              className="text-decoration-none"
              onClick={(e) => handleClick(e, it.id)}
            >
              • {it.title}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
