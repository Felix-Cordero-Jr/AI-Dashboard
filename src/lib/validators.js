// src/lib/validators.js
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateEmail = (email) =>
  email && emailRe.test(String(email).trim());

export const validatePassword = (password) =>
  typeof password === 'string' && password.length >= 6;
