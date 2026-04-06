// src/components/Loading.jsx
export default function Loading() {
  return (
    <div
      className="page-section"
      style={{ textAlign: "center", padding: "2.5rem" }}
    >
      <div className="loading-spinner" />
      <p className="text-muted" style={{ marginTop: "1rem" }}>
        Memuat data...
      </p>
    </div>
  );
}
