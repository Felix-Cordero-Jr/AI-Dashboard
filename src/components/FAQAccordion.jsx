// src/components/FAQAccordion.jsx
'use client';

import { useId } from 'react';

export default function FAQAccordion({ items }) {
  const accId = useId(); // ensure uniqueness when rendered multiple times

  if (!items?.length) {
    return (
      <div className="text-muted text-center py-5">No results. Try a different search term.</div>
    );
  }

  return (
    <div className="accordion" id={`acc-${accId}`}>
      {items.map((item, idx) => {
        const headingId = `acc-${accId}-h-${idx}`;
        const collapseId = `acc-${accId}-c-${idx}`;
        const first = idx === 0;

        return (
          <div className="accordion-item" key={item.id}>
            <h2 className="accordion-header" id={headingId}>
              <button
                className={`accordion-button ${first ? '' : 'collapsed'}`}
                type="button"
                data-bs-toggle="collapse"
                data-bs-target={`#${collapseId}`}
                aria-expanded={first ? 'true' : 'false'}
                aria-controls={collapseId}
              >
                <span className="me-2 badge text-bg-light border">{item.category}</span>
                {item.question}
              </button>
            </h2>
            <div
              id={collapseId}
              className={`accordion-collapse collapse ${first ? 'show' : ''}`}
              aria-labelledby={headingId}
              data-bs-parent={`#acc-${accId}`}
            >
              <div className="accordion-body">
                <p className="mb-0">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
