// src/components/TermsSection.jsx
export default function TermsSection({ id, title, children }) {
  return (
    <section id={id} className="mb-3">
      <div className="card">
        <div className="card-body">
          <h2 className="h5">{title}</h2>
          <div className="mt-2">{children}</div>
        </div>
      </div>
    </section>
  );
}
