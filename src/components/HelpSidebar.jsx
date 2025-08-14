// src/components/HelpSidebar.jsx
import SectionHeading from './SectionHeading';
import QuickLinks from './QuickLinks';
import ContactSupportCard from './ContactSupportCard';

export default function HelpSidebar({ quickLinks }) {
  return (
    <div className="d-flex flex-column gap-3">
      <div className="card">
        <div className="card-header fw-semibold">Most Common Topics</div>
        <div className="card-body">
          <QuickLinks items={quickLinks} />
        </div>
      </div>
      <ContactSupportCard />
    </div>
  );
}
