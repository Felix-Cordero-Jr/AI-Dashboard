// src/app/help/page.jsx
'use client';

import { useMemo, useState } from 'react';

import LayoutShell from '@/components/LayoutShell'; // from your Main Chat Page
import HelpHeader from '@/components/HelpHeader';
import FAQSearch from '@/components/FAQSearch';
import FAQAccordion from '@/components/FAQAccordion';
import SectionHeading from '@/components/SectionHeading';
import HelpSidebar from '@/components/HelpSidebar';

import { FAQ_ITEMS, QUICK_LINKS } from '@/lib/helpData';
import { filterFaqs } from '@/lib/search';

export default function HelpPage() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => filterFaqs(FAQ_ITEMS, query), [query]);

  const sidebar = useMemo(() => <HelpSidebar quickLinks={QUICK_LINKS} />, []);

  return (
    <LayoutShell sidebar={sidebar}>
      {/* Main content column */}
      <div>
        <HelpHeader />
        <FAQSearch value={query} onChange={setQuery} />

        <div className="card">
          <div className="card-body">
            <SectionHeading
              title="FAQs"
              subtitle={query ? `Showing results for “${query}”` : 'Browse common questions'}
            />
            <FAQAccordion items={filtered} />
          </div>
        </div>
      </div>
    </LayoutShell>
  );
}
