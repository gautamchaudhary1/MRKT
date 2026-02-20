import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import ShopPage from './components/ShopPage';
import CartPage from './components/CartPage';

export default function App() {
  // Simple client-side "routing" via state
  const [page, setPage] = useState('shop');

  return (
    <CartProvider>
      <Navbar page={page} setPage={setPage} />

      {page === 'shop' && <ShopPage />}
      {page === 'cart' && <CartPage setPage={setPage} />}
    </CartProvider>
  );
}
