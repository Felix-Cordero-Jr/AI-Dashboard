// src/app/terms-of-service/page.jsx
'use client';

import { useMemo } from 'react';

import LayoutShell from '@/components/LayoutShell';
import TermsHeader from '@/components/TermsHeader';
import TermsContent from '@/components/TermsContent';
import TermsSidebar from '@/components/TermsSidebar';

import { TERMS_META, TERMS_SECTIONS } from '@/lib/termsData';
import { buildToc } from '@/lib/termsUtils';

export default function TermsOfServicePage() {
  const tocItems = useMemo(() => buildToc(TERMS_SECTIONS), []);
  const sidebar = useMemo(() => <TermsSidebar tocItems={tocItems} />, [tocItems]);

  return (
    <LayoutShell sidebar={sidebar}>
      <div id="top" className="d-flex flex-column gap-3">
        <TermsHeader
          title={TERMS_META.title}
          effectiveDate={TERMS_META.effectiveDate}
          version={TERMS_META.version}
        />
        <TermsContent sections={TERMS_SECTIONS} />
      </div>
    </LayoutShell>
  );
}
