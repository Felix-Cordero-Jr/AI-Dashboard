// src/components/DismissibleAlert.jsx
'use client';

import { useState, useEffect } from 'react';

export default function DismissibleAlert({ type = 'success', message, onClose, autoHideMs = 0 }) {
  const [show, setShow] = useState(Boolean(message));

  useEffect(() => {
    setShow(Boolean(message));
  }, [message]);

  useEffect(() => {
    if (!autoHideMs || !show) return;
    const id = setTimeout(() => {
      setShow(false);
      onClose?.();
    }, autoHideMs);
    return () => clearTimeout(id);
  }, [autoHideMs, show, onClose]);

  if (!show || !message) return null;

  return (
    <div className={`alert alert-${type} alert-dismissible fade show`} role="alert">
      {message}
      <button
        type="button"
        className="btn-close"
        aria-label="Close"
        onClick={() => {
          setShow(false);
          onClose?.();
        }}
      />
    </div>
  );
}
