// src/pages/Cart.jsx
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, totalPrice, removeItem, clearCart, updateQuantity } = useCart();

  if (items.length === 0) {
    return (
      <div className="page-section" style={{ textAlign: 'center' }}>
        <h2>Keranjang Kosong</h2>
        <p className="text-muted">Belum ada produk di keranjang Anda.</p>
      </div>
    );
  }

  return (
    <main className="page-section" style={{ width: 'min(1126px, 100%)', margin: '1rem auto', padding: '2rem', display: 'flex', flexDirection: 'column' }}>
      <h2 style={{ marginBottom: '1rem', textAlign: 'center' }}>Keranjang Belanja</h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', flexGrow: 1 }}>
        {items.map((item) => (
          <article key={item.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', minHeight: '110px' }}>
            <div style={{ width: '100px', height: '100px', borderRadius: '14px', background: '#fff6ee', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
              <img
                src={item.image}
                alt={item.title}
                style={{ width: '90%', height: '90%', objectFit: 'contain', maxWidth: '90px', maxHeight: '90px' }}
              />
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <h4 style={{ margin: '0 0 0.25rem', fontSize: '1.1rem', lineHeight: 1.3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.title}</h4>
              <p className="text-muted" style={{ margin: '0.12rem 0 0.5rem', fontSize: '0.95rem' }}>${item.price.toFixed(2)}</p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <button className="btn btn-ghost btn-sm" onClick={() => updateQuantity(item.id, 'decrease')} style={{ minWidth: '36px', padding: '0.25rem 0.6rem' }}>-</button>
                <span style={{ minWidth: '20px', textAlign: 'center', fontWeight: 600 }}>{item.quantity}</span>
                <button className="btn btn-ghost btn-sm" onClick={() => updateQuantity(item.id, 'increase')} style={{ minWidth: '36px', padding: '0.25rem 0.6rem' }}>+</button>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.4rem' }}>
              <p style={{ margin: 0, fontWeight: '700', fontSize: '1rem' }}>${(item.price * item.quantity).toFixed(2)}</p>
              <button className="btn btn-secondary" onClick={() => removeItem(item.id)} style={{ fontSize: '0.95rem', minWidth: '90px' }}>Hapus</button>
            </div>
          </article>
        ))}
      </div>

      <section style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '1rem' }}>
        <div>
          <h3 style={{ margin: 0 }}>Total: ${totalPrice.toFixed(2)}</h3>
        </div>
        <button className="btn btn-primary" onClick={clearCart} style={{ minWidth: '180px' }}>Checkout</button>
      </section>
    </main>
  );
}