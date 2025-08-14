// src/components/SignInForm.jsx
'use client';

import { useState } from 'react';
import LoadingButton from './LoadingButton';
import { validateEmail, validatePassword } from '@/lib/validators';

export default function SignInForm({ onSubmit, busy }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({});

  const emailInvalid = touched.email && !validateEmail(email);
  const passwordInvalid = touched.password && !validatePassword(password);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });
    if (!validateEmail(email) || !validatePassword(password)) return;
    onSubmit?.({ email, password });
  };

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <div className="card-body">
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <input
            id="email"
            type="email"
            className={`form-control ${emailInvalid ? 'is-invalid' : ''}`}
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, email: true }))}
          />
          {emailInvalid && <div className="invalid-feedback">Enter a valid email.</div>}
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
          <input
            id="password"
            type="password"
            className={`form-control ${passwordInvalid ? 'is-invalid' : ''}`}
            placeholder="Your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, password: true }))}
          />
          {passwordInvalid && <div className="invalid-feedback">Password must be at least 6 characters.</div>}
        </div>

        <LoadingButton type="submit" className="btn-primary w-100" loading={busy}>
          Sign in
        </LoadingButton>
      </div>
    </form>
  );
}
