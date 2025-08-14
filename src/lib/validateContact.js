// src/lib/validateContact.js
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContact({ name, email, subject, message, botField }) {
  const errors = {};
  if (botField) {
    // honeypot tripped: treat as invalid
    errors.form = 'Spam detected.';
  }
  if (!name?.trim()) errors.name = 'Name is required.';
  if (!email?.trim()) errors.email = 'Email is required.';
  else if (!emailRe.test(email)) errors.email = 'Enter a valid email address.';
  if (!subject?.trim()) errors.subject = 'Subject is required.';
  if (!message?.trim()) errors.message = 'Message is required.';
  return { valid: Object.keys(errors).length === 0, errors };
}
