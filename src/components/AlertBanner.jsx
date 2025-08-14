// src/components/AlertBanner.jsx
'use client';

import { useEffect, useState } from 'react';

export default function AlertBanner({ type = 'danger', message, autoHideMs = 0 }) {
  const [show, setShow] = useState(Boolean(message));

  useEffect(() => { setShow(Boolean(message)); }, [message]);

  useEffect(() => {
    if (!autoHideMs || !show) return;
    const id = setTimeout(() => setShow(false), autoHideMs);
    return () => clearTimeout(id);
  }, [autoHideMs, show]);

  if (!show || !message) return null;

  return (
    <div className={`alert alert-${type} alert-dismissible fade show`} role="alert">
      {message}
      <button type="button" className="btn-close" aria-label="Close" onClick={() => setShow(false)} />
    </div>
  );
}
