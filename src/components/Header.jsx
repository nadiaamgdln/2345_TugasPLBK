// src/components/Header.jsx
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Header() {
  const { totalItems } = useCart();

  return (
    <header
      className="card"
      style={{ padding: "0.75rem 1rem", margin: "0.85rem 0" }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "0.75rem",
        }}
      >
        <Link to="/" className="brand-link">
          <h1 style={{ fontSize: "1.5rem", margin: 0 }}>Beetc's Store</h1>
        </Link>
        <nav style={{ display: "flex", gap: "0.95rem", alignItems: "center" }}>
          <Link to="/" className="btn btn-ghost">
            Home
          </Link>
          <Link to="/cart" className="btn btn-ghost">
            Cart ({totalItems})
          </Link>
        </nav>
      </div>
    </header>
  );
}
