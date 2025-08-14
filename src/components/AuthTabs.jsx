// src/components/AuthTabs.jsx
'use client';

export default function AuthTabs({ active, onChange }) {
  return (
    <ul className="nav nav-pills nav-fill mb-3" role="tablist">
      <li className="nav-item" role="presentation">
        <button
          className={`nav-link ${active === 'password' ? 'active' : ''}`}
          onClick={() => onChange('password')}
          type="button"
          role="tab"
          aria-selected={active === 'password'}
        >
          Email & Password
        </button>
      </li>
      <li className="nav-item" role="presentation">
        <button
          className={`nav-link ${active === 'magic' ? 'active' : ''}`}
          onClick={() => onChange('magic')}
          type="button"
          role="tab"
          aria-selected={active === 'magic'}
        >
          Magic Link
        </button>
      </li>
    </ul>
  );
}
