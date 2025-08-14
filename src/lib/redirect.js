// src/lib/redirect.js
const KEY = 'auth.redirect.path';

export const rememberRedirectPath = (path) => {
  if (typeof window === 'undefined') return;
  try { localStorage.setItem(KEY, path || '/'); } catch {}
};

export const consumeRedirectPath = () => {
  if (typeof window === 'undefined') return '/';
  try {
    const p = localStorage.getItem(KEY) || '/';
    localStorage.removeItem(KEY);
    return p;
  } catch {
    return '/';
  }
};
