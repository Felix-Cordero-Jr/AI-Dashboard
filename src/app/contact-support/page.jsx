// src/app/contact-support/page.jsx
'use client';

import { useMemo, useState } from 'react';

import LayoutShell from '@/components/LayoutShell'; // reusing your existing shell
import ContactHeader from '@/components/ContactHeader';
import ContactForm from '@/components/ContactForm';
import SupportInfo from '@/components/SupportInfo';
import SupportLinks from '@/components/SupportLinks';
import DismissibleAlert from '@/components/DismissibleAlert';

import { submitTicket } from '@/lib/supportService';

export default function ContactSupportPage() {
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async ({ name, email, subject, message, botField }) => {
    try {
      setSubmitting(true);
      setSuccessMsg('');
      setErrorMsg('');

      const { data, error } = await submitTicket({ name, email, subject, message });

      if (error) throw error;
      setSuccessMsg('Thanks! Your message was sent. Our team will get back to you soon.');
    } catch (e) {
      setErrorMsg('Sorry, something went wrong while sending your message. Please try again.');
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  const sidebar = useMemo(
    () => (
      <div className="d-flex flex-column gap-3">
        <SupportInfo />
        <SupportLinks />
      </div>
    ),
    []
  );

  return (
    <LayoutShell sidebar={sidebar}>
      <div className="d-flex flex-column gap-3">
        <ContactHeader />

        {/* Alerts */}
        {successMsg && (
          <DismissibleAlert
            type="success"
            message={successMsg}
            onClose={() => setSuccessMsg('')}
            autoHideMs={6000}
          />
        )}
        {errorMsg && (
          <DismissibleAlert
            type="danger"
            message={errorMsg}
            onClose={() => setErrorMsg('')}
          />
        )}

        <ContactForm onSubmit={handleSubmit} submitting={submitting} />
      </div>
    </LayoutShell>
  );
}
