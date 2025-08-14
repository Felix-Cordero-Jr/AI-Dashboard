// src/components/AvatarCircle.jsx
export default function AvatarCircle({ initials = 'A' }) {
  return (
    <div
      className="rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center"
      style={{ width: 40, height: 40, flex: '0 0 40px' }}
      aria-label="avatar"
    >
      <span className="fw-semibold">{initials}</span>
    </div>
  );
}
