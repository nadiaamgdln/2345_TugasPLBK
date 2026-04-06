// src/pages/Cart.jsx
import { useCart } from "../context/CartContext";
import dayjs from "dayjs";
import { useState } from "react";
import { checkoutSchema } from "../utils/validation";

export default function Cart() {
  const { items, totalPrice, removeItem, clearCart, updateQuantity } =
    useCart();

  const today = dayjs().format("DD MMMM YYYY");

  const [form, setForm] = useState({
    nama: "",
    alamat: "",
    telepon: "",
  });

  const [errors, setErrors] = useState({});
  const [showModal, setShowModal] = useState(false); // ✅ popup state

  const handleSubmit = () => {
    const result = checkoutSchema.safeParse(form);

    if (!result.success) {
      setErrors(result.error.flatten().fieldErrors);
    } else {
      setErrors({});
      alert("Checkout berhasil!");
      clearCart();
      setShowModal(false); // tutup modal
    }
  };

  if (items.length === 0) {
    return (
      <div className="page-section" style={{ textAlign: "center" }}>
        <h2>Keranjang Kosong</h2>
        <p className="text-muted">Belum ada produk di keranjang Anda.</p>
      </div>
    );
  }

  return (
    <>
      <main
        className="page-section"
        style={{
          width: "min(1126px, 100%)",
          margin: "1rem auto",
          padding: "2rem",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <h2 style={{ marginBottom: "1rem", textAlign: "center" }}>
          Keranjang Belanja
        </h2>

        {/* LIST ITEM */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.75rem",
            flexGrow: 1,
          }}
        >
          {items.map((item) => (
            <article
              key={item.id}
              className="card"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                padding: "1rem",
                minHeight: "110px",
              }}
            >
              <div
                style={{
                  width: "120px",
                  height: "120px",
                  borderRadius: "18px",
                  background: "#fff6ee",
                  display: "grid",
                  placeItems: "center",
                  flexShrink: 0,
                  overflow: "hidden",
                  padding: "0.75rem",
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{
                    width: "auto",
                    height: "auto",
                    maxWidth: "100%",
                    maxHeight: "100%",
                    objectFit: "contain",
                    display: "block",
                  }}
                />
              </div>

              <div style={{ flex: 1 }}>
                <h4>{item.title}</h4>
                <p className="text-muted">${item.price.toFixed(2)}</p>

                <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                  <button
                    className="btn btn-secondary btn-icon"
                    onClick={() => updateQuantity(item.id, "decrease")}
                    aria-label="Kurangi jumlah"
                  >
                    -
                  </button>
                  <span style={{ minWidth: "2rem", textAlign: "center" }}>{item.quantity}</span>
                  <button
                    className="btn btn-secondary btn-icon"
                    onClick={() => updateQuantity(item.id, "increase")}
                    aria-label="Tambah jumlah"
                  >
                    +
                  </button>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", alignItems: "flex-end" }}>
                <p>${(item.price * item.quantity).toFixed(2)}</p>
                <button
                  className="btn btn-hapus"
                  onClick={() => removeItem(item.id)}
                >
                  Hapus
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* TOTAL */}
        <section
          style={{
            marginTop: "1.5rem",
            display: "flex",
            justifyContent: "flex-end",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <h3 style={{ margin: 0, lineHeight: 1.2 }}>
            Total: ${totalPrice.toFixed(2)}
          </h3>

          {/* ✅ tombol buka popup */}
          <button
            className="btn btn-primary btn-checkout"
            onClick={() => setShowModal(true)}
          >
            Checkout
          </button>
        </section>
      </main>

      {/* ================= MODAL ================= */}
      {showModal && (
        <div className="checkout-modal-overlay">
          <div className="checkout-modal">
            <h3 className="checkout-modal-title">Form Checkout</h3>

            <p className="checkout-modal-date">Tanggal Order: {today}</p>

            <div className="checkout-form">
              <input
                className="input-pill"
                placeholder="Nama"
                value={form.nama}
                onChange={(e) => setForm({ ...form, nama: e.target.value })}
              />
              {errors.nama && (
                <span className="checkout-error">{errors.nama[0]}</span>
              )}

              <input
                className="input-pill"
                placeholder="Alamat"
                value={form.alamat}
                onChange={(e) => setForm({ ...form, alamat: e.target.value })}
              />
              {errors.alamat && (
                <span className="checkout-error">{errors.alamat[0]}</span>
              )}

              <input
                className="input-pill"
                placeholder="No Telepon"
                value={form.telepon}
                onChange={(e) => setForm({ ...form, telepon: e.target.value })}
              />
              {errors.telepon && (
                <span className="checkout-error">{errors.telepon[0]}</span>
              )}

              <div className="checkout-actions">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowModal(false)}
                >
                  Batal
                </button>
                <button className="btn btn-primary" onClick={handleSubmit}>
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
