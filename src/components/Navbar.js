import React from 'react';
import { useCart } from '../context/CartContext';
import styles from './Navbar.module.css';

export default function Navbar({ page, setPage }) {
  const { totalItems } = useCart();

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <button className={styles.logo} onClick={() => setPage('shop')}>
          MRKТ
        </button>

        <nav className={styles.nav}>
          <button
            className={`${styles.navBtn} ${page === 'shop' ? styles.active : ''}`}
            onClick={() => setPage('shop')}
          >
            Shop
          </button>
          <button
            className={`${styles.navBtn} ${page === 'cart' ? styles.active : ''}`}
            onClick={() => setPage('cart')}
          >
            Cart
            {totalItems > 0 && (
              <span className={styles.badge} key={totalItems}>
                {totalItems}
              </span>
            )}
          </button>
        </nav>
      </div>
    </header>
  );
}
