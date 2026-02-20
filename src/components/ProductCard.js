import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import styles from './ProductCard.module.css';

// ── Star Rating ─────────────────────────────────────────────
function Stars({ rating }) {
  return (
    <span className={styles.stars} title={`${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map(n => (
        <span key={n} className={n <= Math.round(rating) ? styles.starFilled : styles.starEmpty}>
          ★
        </span>
      ))}
      <span className={styles.ratingNum}>{rating}</span>
    </span>
  );
}

// ── ProductCard ─────────────────────────────────────────────
export default function ProductCard({ product }) {
  const { addItem, cart } = useCart();
  const [added, setAdded] = useState(false);

  const inCart = cart.find(i => i.id === product.id);

  function handleAdd() {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <article className={`${styles.card} animate-in`}>
      {product.badge && (
        <span className={`${styles.badge} ${styles[product.badge.toLowerCase().replace(' ', '')]}`}>
          {product.badge}
        </span>
      )}

      <div className={styles.emoji}>{product.emoji}</div>

      <div className={styles.body}>
        <span className={styles.category}>{product.category}</span>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.desc}>{product.description}</p>

        <div className={styles.meta}>
          <Stars rating={product.rating} />
          <span className={styles.reviews}>({product.reviews})</span>
        </div>
      </div>

      <div className={styles.footer}>
        <span className={styles.price}>₹{product.price.toLocaleString('en-IN')}</span>
        <button
          className={`${styles.addBtn} ${added ? styles.added : ''} ${inCart ? styles.inCart : ''}`}
          onClick={handleAdd}
        >
          {added ? '✓ Added!' : inCart ? `In Cart (${inCart.qty})` : 'Add to Cart'}
        </button>
      </div>
    </article>
  );
}