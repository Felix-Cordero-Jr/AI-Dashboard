// src/components/StatusIndicator.jsx
export default function StatusIndicator({ label = 'Online' }) {
  return (
    <div className="d-inline-flex align-items-center gap-2">
      <span
        className="rounded-circle bg-success"
        style={{ width: 10, height: 10, display: 'inline-block' }}
        aria-label="status online"
      />
      <small className="text-muted">{label}</small>
    </div>
  );
}
