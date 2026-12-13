import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const StoreContext = createContext(null);
export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => JSON.parse(localStorage.getItem('me-cart') || '[]'));
  useEffect(() => localStorage.setItem('me-cart', JSON.stringify(cart)), [cart]);

  const addToCart = (product, quantity = 1) => {
    setCart(current => {
      const found = current.find(item => item.id === product.id);
      return found
        ? current.map(item => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item)
        : [...current, { ...product, quantity }];
    });
  };
  const changeQuantity = (id, quantity) => {
    if (quantity < 1) return;
    setCart(current => current.map(item => item.id === id ? { ...item, quantity } : item));
  };
  const removeFromCart = id => setCart(current => current.filter(item => item.id !== id));
  const clearCart = () => setCart([]);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const value = useMemo(() => ({ cart, addToCart, changeQuantity, removeFromCart, clearCart, cartCount, subtotal }), [cart, cartCount, subtotal]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export const useStore = () => useContext(StoreContext);
