// src/lib/search.js

const normalize = (s) =>
  (s || '')
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .trim();

export const matchesQuery = (text, query) => {
  const q = normalize(query);
  if (!q) return true;
  return normalize(text).includes(q);
};

export const filterFaqs = (faqs, query) =>
  faqs.filter(
    (f) =>
      matchesQuery(f.question, query) ||
      matchesQuery(f.answer, query) ||
      matchesQuery(f.category, query)
  );
