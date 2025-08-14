// src/components/LoadingSpinner.jsx
export default function LoadingSpinner({ small = false, className = '' }) {
  const size = small ? 'spinner-border-sm' : '';
  return (
    <div className={`d-inline-flex align-items-center ${className}`}>
      <div className={`spinner-border ${size}`} role="status" aria-label="loading">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
}
