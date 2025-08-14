// src/components/OAuthButtons.jsx
'use client';

import LoadingButton from './LoadingButton';

export default function OAuthButtons({ onOAuth, busy }) {
  return (
    <div className="card">
      <div className="card-body">
        <div className="d-grid gap-2">
          <LoadingButton
            className="btn-outline-dark"
            loading={busy === 'google'}
            onClick={() => onOAuth?.('google')}
            type="button"
          >
            Continue with Google
          </LoadingButton>
          <LoadingButton
            className="btn-outline-dark"
            loading={busy === 'github'}
            onClick={() => onOAuth?.('github')}
            type="button"
          >
            Continue with GitHub
          </LoadingButton>
        </div>
      </div>
    </div>
  );
}
