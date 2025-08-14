// src/components/TermsContent.jsx
import TermsSection from './TermsSection';

export default function TermsContent({ sections }) {
  return (
    <div className="d-flex flex-column">
      {sections.map((s) => (
        <TermsSection key={s.id} id={s.id} title={s.title}>
          {s.body?.map((p, i) => (
            <p key={i} className="mb-2">{p}</p>
          ))}
          {s.bullets?.length ? (
            <ul className="mb-0">
              {s.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          ) : null}
        </TermsSection>
      ))}
    </div>
  );
}
