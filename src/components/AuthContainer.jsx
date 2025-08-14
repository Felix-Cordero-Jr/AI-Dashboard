// src/components/AuthContainer.jsx
export default function AuthContainer({ children }) {
  return (
    <div className="container py-5 d-flex justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
      <div className="col-12 col-sm-10 col-md-8 col-lg-6">{children}</div>
    </div>
  );
}
