// src/components/ContactForm.jsx
'use client';

import { useState } from 'react';
import { validateContact } from '@/lib/validateContact';

const SUBJECTS = ['General Inquiry', 'Billing', 'Account Access', 'Bug Report', 'Feature Request'];

export default function ContactForm({ onSubmit, submitting }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    botField: '', // honeypot
  });
  const [touched, setTouched] = useState({});
  const { valid, errors } = validateContact(form);

  const setField = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!valid) {
      setTouched({
        name: true,
        email: true,
        subject: true,
        message: true,
      });
      return;
    }
    onSubmit?.(form);
  };

  const showError = (key) => touched[key] && errors[key];

  return (
    <form noValidate onSubmit={handleSubmit} className="card">
      <div className="card-header fw-semibold">Send us a message</div>
      <div className="card-body">
        {/* Honeypot */}
        <div className="d-none">
          <label htmlFor="botField" className="form-label">Leave this field empty</label>
          <input
            id="botField"
            type="text"
            value={form.botField}
            onChange={(e) => setField('botField', e.target.value)}
            className="form-control"
            autoComplete="off"
            tabIndex={-1}
          />
        </div>

        <div className="row g-3">
          <div className="col-md-6">
            <label htmlFor="name" className="form-label">Full Name</label>
            <input
              id="name"
              className={`form-control ${showError('name') ? 'is-invalid' : ''}`}
              placeholder="Jane Doe"
              value={form.name}
              onChange={(e) => setField('name', e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, name: true }))}
            />
            {showError('name') && <div className="invalid-feedback">{errors.name}</div>}
          </div>

          <div className="col-md-6">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              id="email"
              type="email"
              className={`form-control ${showError('email') ? 'is-invalid' : ''}`}
              placeholder="jane@example.com"
              value={form.email}
              onChange={(e) => setField('email', e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, email: true }))}
            />
            {showError('email') && <div className="invalid-feedback">{errors.email}</div>}
          </div>

          <div className="col-12">
            <label htmlFor="subject" className="form-label">Subject</label>
            <select
              id="subject"
              className={`form-select ${showError('subject') ? 'is-invalid' : ''}`}
              value={form.subject}
              onChange={(e) => setField('subject', e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, subject: true }))}
            >
              <option value="">Select a subject…</option>
              {SUBJECTS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            {showError('subject') && <div className="invalid-feedback">{errors.subject}</div>}
          </div>

          <div className="col-12">
            <label htmlFor="message" className="form-label">Message</label>
            <textarea
              id="message"
              rows={6}
              className={`form-control ${showError('message') ? 'is-invalid' : ''}`}
              placeholder="Describe your issue or question…"
              value={form.message}
              onChange={(e) => setField('message', e.target.value)}
              onBlur={() => setTouched((t) => ({ ...t, message: true }))}
            />
            {showError('message') && <div className="invalid-feedback">{errors.message}</div>}
          </div>
        </div>
      </div>

      <div className="card-footer d-flex justify-content-end gap-2">
        <button
          type="reset"
          className="btn btn-outline-secondary"
          onClick={() => {
            setForm({ name: '', email: '', subject: '', message: '', botField: '' });
            setTouched({});
          }}
          disabled={submitting}
        >
          Clear
        </button>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Sending…' : 'Send Message'}
        </button>
      </div>
    </form>
  );
}
