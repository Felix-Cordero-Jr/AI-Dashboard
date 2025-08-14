// src/components/TermsSidebar.jsx
import TermsToc from './TermsToc';
import DownloadTermsButton from './DownloadTermsButton';
import ContactLegalCard from './ContactLegalCard';

export default function TermsSidebar({ tocItems }) {
  return (
    <div className="d-flex flex-direction-column flex-column gap-3">
      <TermsToc items={tocItems} />
      <div className="card">
        <div className="card-body">
          <DownloadTermsButton />
        </div>
      </div>
      <ContactLegalCard />
    </div>
  );
}
