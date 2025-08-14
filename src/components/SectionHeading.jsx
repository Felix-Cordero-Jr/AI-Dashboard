// src/components/SectionHeading.jsx
export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="mb-2">
      <div className="d-flex align-items-end justify-content-between">
        <h2 className="h5 mb-0">{title}</h2>
        {subtitle && <span className="text-muted small">{subtitle}</span>}
      </div>
    </div>
  );
}
