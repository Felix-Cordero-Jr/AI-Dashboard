// src/components/FAQSearch.jsx
'use client';

export default function FAQSearch({ value, onChange }) {
  return (
    <div className="mb-3">
      <div className="input-group">
        <span className="input-group-text" id="faq-search">
          <i className="bi bi-search" aria-hidden="true"></i>
        </span>
        <input
          type="text"
          className="form-control"
          placeholder="Search FAQs (e.g., billing, privacy, reset)…"
          aria-label="Search FAQs"
          aria-describedby="faq-search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
    </div>
  );
}
