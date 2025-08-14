// src/components/LoadingButton.jsx
export default function LoadingButton({ loading, children, className = '', ...props }) {
  return (
    <button className={`btn ${className}`} disabled={loading || props.disabled} {...props}>
      {loading && <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>}
      {children}
    </button>
  );
}
