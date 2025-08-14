// src/app/auth/sign-in/page.jsx
'use client';

import { useEffect, useMemo, useState } from 'react';
import AuthContainer from '@/components/AuthContainer';
import AuthHeader from '@/components/AuthHeader';
import AuthTabs from '@/components/AuthTabs';
import SignInForm from '@/components/SignInForm';
import MagicLinkForm from '@/components/MagicLinkForm';
import OAuthButtons from '@/components/OAuthButtons';
import AlertBanner from '@/components/AlertBanner';
import PolicyLinksInline from '@/components/PolicyLinksInline';

import { signInWithPassword, sendMagicLink, signInWithOAuth, getSession } from '@/lib/authService';
import { rememberRedirectPath } from '@/lib/redirect';

export default function SignInPage() {
  const [tab, setTab] = useState('password'); // 'password' | 'magic'
  const [busy, setBusy] = useState(false);
  const [oauthBusy, setOauthBusy] = useState(null); // 'google' | 'github' | null
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');

  const callbackUrl = useMemo(() => {
    if (typeof window === 'undefined') return '';
    return `${window.location.origin}/auth/callback`;
  }, []);

  // If already signed in, bounce to home
  useEffect(() => {
    (async () => {
      try {
        const { data } = await getSession();
        if (data?.session) {
          window.location.replace('/');
        }
      } catch {}
    })();
  }, []);

  const handlePasswordSignIn = async ({ email, password }) => {
    setBusy(true);
    setErrorMsg('');
    try {
      rememberRedirectPath('/'); // or store a deep link if you have one
      const { error } = await signInWithPassword({ email, password });
      if (error) throw error;
      window.location.replace('/'); // session is set client-side
    } catch (e) {
      setErrorMsg(e?.message || 'Sign‑in failed. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const handleMagicLink = async ({ email }) => {
    setBusy(true);
    setErrorMsg('');
    setInfoMsg('');
    try {
      rememberRedirectPath('/');
      const { error } = await sendMagicLink({ email, redirectTo: callbackUrl });
      if (error) throw error;
      setInfoMsg('Check your email for the sign‑in link.');
    } catch (e) {
      setErrorMsg(e?.message || 'Could not send magic link.');
    } finally {
      setBusy(false);
    }
  };

  const handleOAuth = async (provider) => {
    setOauthBusy(provider);
    setErrorMsg('');
    try {
      rememberRedirectPath('/');
      const { error } = await signInWithOAuth({ provider, redirectTo: callbackUrl });
      if (error) throw error;
      // Redirect occurs automatically by Supabase
    } catch (e) {
      setErrorMsg(e?.message || 'OAuth sign‑in failed.');
      setOauthBusy(null);
    }
  };

  return (
    <AuthContainer>
      {errorMsg && <AlertBanner type="danger" message={errorMsg} />}
      {infoMsg && <AlertBanner type="info" message={infoMsg} autoHideMs={6000} />}

      <div className="card shadow-sm">
        <div className="card-body">
          <AuthHeader />
          <AuthTabs active={tab} onChange={setTab} />
          <div className="d-flex flex-column gap-3">
            {tab === 'password' ? (
              <SignInForm onSubmit={handlePasswordSignIn} busy={busy} />
            ) : (
              <MagicLinkForm onSubmit={handleMagicLink} busy={busy} />
            )}
            <OAuthButtons onOAuth={handleOAuth} busy={oauthBusy} />
          </div>
          <div className="mt-3">
            <PolicyLinksInline />
          </div>
        </div>
      </div>
    </AuthContainer>
  );
}
