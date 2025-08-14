// src/components/PolicyLinksInline.jsx
import Link from 'next/link';

export default function PolicyLinksInline() {
  return (
    <div className="text-center text-muted small">
      By continuing, you agree to our{' '}
      <Link className="text-decoration-none" href="/terms-of-service">Terms</Link>
      {' '}and{' '}
      <Link className="text-decoration-none" href="/privacy-policy">Privacy Policy</Link>.
    </div>
  );
}
