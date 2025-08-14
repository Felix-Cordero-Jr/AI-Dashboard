// src/app/auth/callback/page.jsx
'use client';

import { useEffect, useState } from 'react';
import AuthContainer from '@/components/AuthContainer';
import { consumeRedirectPath } from '@/lib/redirect';
import { getSession } from '@/lib/authService';

export default function AuthCallbackPage() {
  const [status, setStatus] = useState('Verifying your session…');

  useEffect(() => {
    (async () => {
      try {
        // Supabase will parse hash params & set the session automatically
        const { data, error } = await getSession();
        if (error) throw error;
        if (data?.session) {
          setStatus('Success! Redirecting…');
          const to = consumeRedirectPath();
          window.location.replace(to || '/');
        } else {
          setStatus('No active session found. You can close this tab and sign in again.');
        }
      } catch {
        setStatus('Something went wrong during sign‑in. Please try again.');
      }
    })();
  }, []);

  return (
    <AuthContainer>
      <div className="card shadow-sm">
        <div className="card-body text-center">
          <div className="spinner-border mb-3" role="status" aria-hidden="true"></div>
          <p className="mb-0">{status}</p>
        </div>
      </div>
    </AuthContainer>
  );
}
