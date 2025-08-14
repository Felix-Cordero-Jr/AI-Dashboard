// src/lib/storage.js
const KEY = 'ace.support.sessionId';

export const getOrCreateSessionId = () => {
  if (typeof window === 'undefined') return null;
  let id = window.localStorage.getItem(KEY);
  if (!id) {
    id = crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    window.localStorage.setItem(KEY, id);
  }
  return id;
};

export const clearSessionId = () => {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(KEY);
};
