// src/components/PolicySidebar.jsx
import PolicyToc from './PolicyToc';
import ContactPrivacyCard from './ContactPrivacyCard';
import DownloadPolicyButton from './DownloadPolicyButton';

export default function PolicySidebar({ tocItems }) {
  return (
    <div className="d-flex flex-column gap-3">
      <PolicyToc items={tocItems} />
      <div className="card">
        <div className="card-body">
          <DownloadPolicyButton />
        </div>
      </div>
      <ContactPrivacyCard />
    </div>
  );
}
