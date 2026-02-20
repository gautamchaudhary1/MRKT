import React, { createContext, useContext, useReducer } from 'react';

// ─── Context ───────────────────────────────────────────────
const CartContext = createContext(null);

// ─── Reducer ───────────────────────────────────────────────
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const exists = state.find(i => i.id === action.payload.id);
      if (exists) {
        return state.map(i =>
          i.id === action.payload.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...state, { ...action.payload, qty: 1 }];
    }
    case 'REMOVE_ITEM':
      return state.filter(i => i.id !== action.payload);
    case 'INCREMENT':
      return state.map(i =>
        i.id === action.payload ? { ...i, qty: i.qty + 1 } : i
      );
    case 'DECREMENT':
      return state
        .map(i => i.id === action.payload ? { ...i, qty: i.qty - 1 } : i)
        .filter(i => i.qty > 0);
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

// ─── Provider ──────────────────────────────────────────────
export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);

  const addItem     = (product) => dispatch({ type: 'ADD_ITEM', payload: product });
  const removeItem  = (id)      => dispatch({ type: 'REMOVE_ITEM', payload: id });
  const increment   = (id)      => dispatch({ type: 'INCREMENT', payload: id });
  const decrement   = (id)      => dispatch({ type: 'DECREMENT', payload: id });
  const clearCart   = ()        => dispatch({ type: 'CLEAR' });

  const totalItems  = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal    = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const tax         = subtotal * 0.08;
  const total       = subtotal + tax;

  return (
    <CartContext.Provider value={{
      cart, addItem, removeItem, increment, decrement, clearCart,
      totalItems, subtotal, tax, total
    }}>
      {children}
    </CartContext.Provider>
  );
}

// ─── Hook ──────────────────────────────────────────────────
export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
