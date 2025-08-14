// src/lib/helpData.js

// FAQ items (extend freely)
export const FAQ_ITEMS = [
  {
    id: 'getting-started',
    category: 'Getting Started',
    question: 'How do I start a new chat?',
    answer:
      'Go to the main chat page and type your message in the input box, then press Enter or click Send.',
  },
  {
    id: 'reset-chat',
    category: 'Chat',
    question: 'How do I reset a conversation?',
    answer:
      'Use the “Reset Chat” button in the Commands panel to clear the current session messages.',
  },
  {
    id: 'account',
    category: 'Account',
    question: 'Do I need an account to use the assistant?',
    answer:
      'You can browse publicly, but signing in enables synced sessions and personalized help.',
  },
  {
    id: 'billing',
    category: 'Billing',
    question: 'Where can I find billing information?',
    answer:
      'Open the Billing section in your account settings or contact support if you need help.',
  },
  {
    id: 'privacy',
    category: 'Privacy',
    question: 'How is my data used?',
    answer:
      'We process your messages to deliver answers and improve the service. See our Privacy Policy for details.',
  },
];

// Quick links / popular topics
export const QUICK_LINKS = [
  { href: '/privacy-policy', title: 'Privacy Policy', body: 'How we handle your data.' },
  { href: '/terms-of-service', title: 'Terms of Service', body: 'Read the terms you agree to.' },
  { href: '/', title: 'Start a Chat', body: 'Jump back to the assistant.' },
  { href: '/contact-support', title: 'Contact Support', body: 'Get help from a human.' },
];
