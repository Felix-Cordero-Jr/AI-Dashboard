// src/lib/policyData.js

export const POLICY_META = {
  title: 'Privacy Policy',
  lastUpdated: '2025-08-01', // ISO date
};

export const POLICY_SECTIONS = [
  {
    id: 'introduction',
    title: 'Introduction',
    body: [
      'This Privacy Policy explains how we collect, use, disclose, and protect your information when you use our services.',
      'By using our services, you agree to the collection and use of information in accordance with this policy.'
    ],
  },
  {
    id: 'data-we-collect',
    title: 'Information We Collect',
    body: [
      'We collect information that you voluntarily provide, such as messages you send through the chat, your email address, and your support requests.',
    ],
    bullets: [
      'Account information (if you sign in)',
      'Support tickets and related metadata',
      'Usage data (e.g., timestamps, device/browser info)',
    ],
  },
  {
    id: 'how-we-use-it',
    title: 'How We Use Your Information',
    body: [
      'We use your information to operate the service, provide support, improve features, and ensure safety.',
      'We may also use aggregated, de‑identified data for analytics and product development.',
    ],
  },
  {
    id: 'legal-bases',
    title: 'Legal Bases',
    body: [
      'Where applicable, our processing is based on performance of a contract, legitimate interests, compliance with legal obligations, or your consent.'
    ],
  },
  {
    id: 'sharing',
    title: 'Sharing & Disclosure',
    body: [
      'We share information with service providers that help us operate the service (e.g., hosting, analytics, customer support).',
      'We may disclose information to comply with legal obligations or to protect rights, safety, and property.'
    ],
  },
  {
    id: 'retention',
    title: 'Data Retention',
    body: [
      'We retain personal data only for as long as necessary to provide the services and for legitimate business purposes, or as required by law.'
    ],
  },
  {
    id: 'security',
    title: 'Security',
    body: [
      'We implement technical and organizational measures designed to protect your information.',
      'However, no method of transmission over the Internet or electronic storage is completely secure.'
    ],
  },
  {
    id: 'your-rights',
    title: 'Your Rights',
    body: [
      'Depending on your location, you may have rights such as access, correction, deletion, portability, and the right to object or restrict certain processing.',
      'To exercise these rights, contact us using the details below.'
    ],
  },
  {
    id: 'children',
    title: "Children's Privacy",
    body: [
      'Our services are not directed to children under 13 (or other age as required by local law). We do not knowingly collect personal information from children.'
    ],
  },
  {
    id: 'international-transfers',
    title: 'International Transfers',
    body: [
      'Your information may be transferred to and processed in countries other than your own. We take steps to ensure appropriate safeguards are in place.'
    ],
  },
  {
    id: 'changes',
    title: 'Changes to This Policy',
    body: [
      'We may update this policy from time to time. We will revise the “Last updated” date and, where appropriate, provide additional notice.'
    ],
  },
  {
    id: 'contact',
    title: 'Contact Us',
    body: [
      'If you have questions about this policy or our privacy practices, you can contact our Data Protection Officer (DPO) at privacy@example.com.'
    ],
  },
];
