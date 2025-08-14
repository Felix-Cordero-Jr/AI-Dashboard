// src/lib/termsUtils.js

export const formatTermsDate = (iso) => {
  if (!iso) return '—';
  try {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });
  } catch {
    return iso;
  }
};

export const buildToc = (sections) =>
  (sections || []).map((s) => ({ id: s.id, title: s.title }));
