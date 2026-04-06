// src/components/ProductCard.jsx
// Komponen reusable untuk menampilkan produk
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <article
      className="card"
      style={{
        padding: "1rem",
        display: "flex",
        flexDirection: "column",
        minHeight: "100%",
      }}
    >
      <div
        style={{
          width: "100%",
          height: "210px",
          display: "grid",
          placeItems: "center",
          background: "#fff6ee",
          borderRadius: "14px",
          overflow: "hidden",
        }}
      >
        <img
          src={product.image}
          alt={product.title}
          style={{
            width: "auto",
            maxWidth: "70%",
            maxHeight: "90%",
            objectFit: "contain",
            overflow: "hidden",
          }}
        />
      </div>
      <h3
        style={{
          fontSize: "1rem",
          margin: "0.85rem 0 0.45rem",
          flex: 1,
          color: "#4f3e31",
          textAlign: "center",
          minHeight: "54px",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "normal",
          display: "-webkit-box",
          WebkitLineClamp: 2,
          WebkitBoxOrient: "vertical",
        }}
      >
        {product.title}
      </h3>
      <p
        style={{
          fontWeight: "700",
          color: "var(--accent-dark)",
          fontSize: "1.15rem",
          margin: "0.25rem 0",
          textAlign: "center",
        }}
      >
        ${product.price.toFixed(2)}
      </p>
      <div className="product-card-actions">
        <Link
          to={`/product/${product.id}`}
          className="btn btn-secondary"
        >
          Detail
        </Link>
        <button
          onClick={() => addItem(product)}
          className="btn btn-primary"
        >
          + Keranjang
        </button>
      </div>
    </article>
  );
}
