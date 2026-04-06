// src/pages/ProductDetail.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/api";
import Loading from "../components/Loading";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { addItem } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) return <Loading />;
  if (error)
    return (
      <p className="text-muted" style={{ color: "#bb4c3a" }}>
        Error: {error}
      </p>
    );

  return (
    <main
      className="page-section"
      style={{ maxWidth: "900px", marginInline: "auto" }}
    >
      <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
        <div
          style={{
            flex: "1 1 320px",
            background: "#fff6ef",
            borderRadius: "18px",
            padding: "1.1rem",
            display: "grid",
            placeItems: "center",
          }}
        >
          <img
            src={product.image}
            alt={product.title}
            style={{
              width: "100%",
              maxWidth: "320px",
              height: "320px",
              objectFit: "contain",
            }}
          />
        </div>

        <div
          style={{
            flex: "1 1 400px",
            display: "flex",
            flexDirection: "column",
            gap: "0.95rem",
          }}
        >
          <h2>{product.title}</h2>
          <span className="text-muted" style={{ textTransform: "capitalize" }}>
            {product.category}
          </span>
          <p style={{ lineHeight: 1.65, color: "#5b4a3f" }}>
            {product.description}
          </p>
          <h3 style={{ color: "var(--accent-dark)" }}>
            ${product.price.toFixed(2)}
          </h3>
          <button
            onClick={() => addItem(product)}
            className="btn btn-primary"
            style={{ width: "fit-content" }}
          >
            + Tambah ke Keranjang
          </button>
        </div>
      </div>
    </main>
  );
}
