// src/app/privacy-policy/page.jsx
'use client';

import { useMemo } from 'react';

import LayoutShell from '@/components/LayoutShell';
import PolicyHeader from '@/components/PolicyHeader';
import PolicyContent from '@/components/PolicyContent';
import PolicySidebar from '@/components/PolicySidebar';

import { POLICY_META, POLICY_SECTIONS } from '@/lib/policyData';
import { buildToc } from '@/lib/policyUtils';

export default function PrivacyPolicyPage() {
  const tocItems = useMemo(() => buildToc(POLICY_SECTIONS), []);

  const sidebar = useMemo(() => <PolicySidebar tocItems={tocItems} />, [tocItems]);

  return (
    <LayoutShell sidebar={sidebar}>
      <div id="top" className="d-flex flex-column gap-3">
        <PolicyHeader title={POLICY_META.title} lastUpdated={POLICY_META.lastUpdated} />
        <PolicyContent sections={POLICY_SECTIONS} />
      </div>
    </LayoutShell>
  );
}
