// src/lib/termsData.js

export const TERMS_META = {
  title: 'Terms of Service',
  effectiveDate: '2025-08-01', // ISO date
  version: '1.0.0',
};

export const TERMS_SECTIONS = [
  {
    id: 'acceptance',
    title: 'Acceptance of Terms',
    body: [
      'By accessing or using the Service, you agree to be bound by these Terms. If you do not agree, do not use the Service.',
    ],
  },
  {
    id: 'accounts',
    title: 'Accounts & Eligibility',
    body: [
      'You must be legally capable of entering into a binding agreement to use the Service.',
      'You are responsible for maintaining the confidentiality of your account credentials.',
    ],
  },
  {
    id: 'use',
    title: 'Permitted Use & Restrictions',
    body: [
      'You may use the Service only for lawful purposes and in accordance with these Terms.',
    ],
    bullets: [
      'Do not abuse, interfere with, or disrupt the Service.',
      'Do not reverse engineer or attempt to extract source code where not permitted by law.',
      'Do not upload unlawful or harmful content.',
    ],
  },
  {
    id: 'billing',
    title: 'Payments & Billing',
    body: [
      'Paid features are billed according to the plan you select. Fees are non‑refundable unless required by law.',
      'Taxes may apply and are your responsibility where applicable.',
    ],
  },
  {
    id: 'ip',
    title: 'Intellectual Property',
    body: [
      'We and our licensors own all rights, title, and interest in and to the Service, including all related intellectual property.',
      'These Terms do not grant you any rights in or to the trademarks, logos, or other brand features.',
    ],
  },
  {
    id: 'user-content',
    title: 'User Content',
    body: [
      'You retain ownership of your content. By submitting content, you grant us a license to host, process, and display it to operate the Service.',
    ],
  },
  {
    id: 'prohibited-conduct',
    title: 'Prohibited Conduct',
    body: [
      'You may not use the Service to engage in behavior that is illegal, harmful, or infringes the rights of others.',
    ],
    bullets: [
      'Harassment, hate speech, or incitement of violence',
      'Malware, spyware, or attempts to gain unauthorized access',
      'Automated scraping or rate‑limiting evasion',
    ],
  },
  {
    id: 'third-parties',
    title: 'Third‑Party Services',
    body: [
      'The Service may integrate with third‑party products or services. We are not responsible for third‑party terms or policies.',
    ],
  },
  {
    id: 'disclaimers',
    title: 'Disclaimers',
    body: [
      'THE SERVICE IS PROVIDED “AS IS” WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED.',
      'We do not warrant that the Service will be uninterrupted, secure, or error‑free.',
    ],
  },
  {
    id: 'limitation',
    title: 'Limitation of Liability',
    body: [
      'To the maximum extent permitted by law, we will not be liable for any indirect, incidental, special, consequential, or punitive damages.',
    ],
  },
  {
    id: 'indemnity',
    title: 'Indemnification',
    body: [
      'You agree to indemnify and hold us harmless from claims arising out of your use of the Service or violation of these Terms.',
    ],
  },
  {
    id: 'termination',
    title: 'Termination',
    body: [
      'We may suspend or terminate your access to the Service at any time, with or without cause or notice.',
    ],
  },
  {
    id: 'governing-law',
    title: 'Governing Law; Disputes',
    body: [
      'These Terms are governed by the laws of your local jurisdiction unless otherwise required by applicable law.',
      'Any disputes shall be resolved in the courts located in our principal place of business, unless otherwise required by law.',
    ],
  },
  {
    id: 'changes',
    title: 'Changes to These Terms',
    body: [
      'We may update these Terms from time to time. We will revise the “Effective date” and, where appropriate, provide additional notice.',
    ],
  },
  {
    id: 'contact',
    title: 'Contact',
    body: [
      'Questions about these Terms? Contact our legal team at legal@example.com.',
    ],
  },
];
