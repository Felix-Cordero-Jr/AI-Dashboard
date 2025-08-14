// src/components/MagicLinkForm.jsx
'use client';

import { useState } from 'react';
import LoadingButton from './LoadingButton';
import { validateEmail } from '@/lib/validators';

export default function MagicLinkForm({ onSubmit, busy }) {
  const [email, setEmail] = useState('');
  const [touched, setTouched] = useState(false);

  const emailInvalid = touched && !validateEmail(email);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (!validateEmail(email)) return;
    onSubmit?.({ email });
  };

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <div className="card-body">
        <div className="mb-3">
          <label htmlFor="magic-email" className="form-label">Email</label>
          <input
            id="magic-email"
            type="email"
            className={`form-control ${emailInvalid ? 'is-invalid' : ''}`}
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched(true)}
          />
          {emailInvalid && <div className="invalid-feedback">Enter a valid email.</div>}
        </div>

        <LoadingButton type="submit" className="btn-primary w-100" loading={busy}>
          Send magic link
        </LoadingButton>

        <p className="text-muted small mt-2 mb-0">
          We’ll email you a secure sign‑in link. No password required.
        </p>
      </div>
    </form>
  );
}
