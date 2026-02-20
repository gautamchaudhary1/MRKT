import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import styles from './CartPage.module.css';

// ── CartItem ────────────────────────────────────────────────
function CartItem({ item }) {
  const { increment, decrement, removeItem } = useCart();

  return (
    <div className={`${styles.item} animate-in`}>
      <div className={styles.itemEmoji}>{item.emoji}</div>

      <div className={styles.itemInfo}>
        <span className={styles.itemCategory}>{item.category}</span>
        <h3 className={styles.itemName}>{item.name}</h3>
        <span className={styles.itemUnitPrice}>₹{item.price.toLocaleString('en-IN')} each</span>
      </div>

      <div className={styles.qtyControl}>
        <button className={styles.qtyBtn} onClick={() => decrement(item.id)} title="Decrease">−</button>
        <span className={styles.qty}>{item.qty}</span>
        <button className={styles.qtyBtn} onClick={() => increment(item.id)} title="Increase">+</button>
      </div>

      <div className={styles.itemRight}>
        <span className={styles.itemTotal}>₹{(item.price * item.qty).toLocaleString('en-IN')}</span>
        <button className={styles.removeBtn} onClick={() => removeItem(item.id)} title="Remove item">
          ✕
        </button>
      </div>
    </div>
  );
}

// ── OrderSummary ────────────────────────────────────────────
function OrderSummary({ setPage }) {
  const { subtotal, tax, total, clearCart, totalItems } = useCart();
  const [ordered, setOrdered] = useState(false);

  function handleCheckout() {
    setOrdered(true);
    setTimeout(() => {
      clearCart();
      setOrdered(false);
      setPage('shop');
    }, 2500);
  }

  return (
    <aside className={styles.summary}>
      <h2 className={styles.summaryTitle}>Order Summary</h2>

      <div className={styles.summaryLines}>
        <div className={styles.summaryLine}>
          <span>Subtotal ({totalItems} item{totalItems !== 1 ? 's' : ''})</span>
          <span>₹{subtotal.toLocaleString('en-IN')}</span>
        </div>
        <div className={styles.summaryLine}>
          <span>Shipping</span>
          <span className={styles.free}>Free</span>
        </div>
        <div className={styles.summaryLine}>
          <span>Tax (18% GST)</span>
          <span>₹{tax.toLocaleString('en-IN')}</span>
        </div>
      </div>

      <div className={styles.summaryTotal}>
        <span>Total</span>
        <span>₹{total.toLocaleString('en-IN')}</span>
      </div>

      <button
        className={`${styles.checkoutBtn} ${ordered ? styles.success : ''}`}
        onClick={handleCheckout}
        disabled={ordered}
      >
        {ordered ? '🎉 Order placed!' : 'Checkout'}
      </button>

      <p className={styles.secureNote}>🔒 Secure checkout · Free returns</p>
    </aside>
  );
}

// ── CartPage ────────────────────────────────────────────────
export default function CartPage({ setPage }) {
  const { cart } = useCart();

  if (cart.length === 0) {
    return (
      <main className={styles.page}>
        <div className={styles.empty}>
          <span className={styles.emptyIcon}>🛒</span>
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added anything yet.</p>
          <button className={styles.shopBtn} onClick={() => setPage('shop')}>
            Browse products
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <h1 className={styles.pageTitle}>Your Cart</h1>

      <div className={styles.layout}>
        {/* ── Item List ── */}
        <section className={styles.items}>
          {cart.map(item => (
            <CartItem key={item.id} item={item} />
          ))}
        </section>

        {/* ── Summary ── */}
        <OrderSummary setPage={setPage} />
      </div>
    </main>
  );
}