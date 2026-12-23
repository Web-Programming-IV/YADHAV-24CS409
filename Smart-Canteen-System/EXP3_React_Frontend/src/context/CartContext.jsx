import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);
const STORAGE_KEY = 'freshbite_exp3_cart';

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  const addToCart = (food) => {
    const id = food._id || food.id;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.foodId === id);
      if (existing) {
        return prev.map((item) =>
          item.foodId === id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          foodId: id,
          foodName: food.foodName,
          category: food.category,
          price: Number(food.price),
          image: food.image || '/images/idli.png',
          quantity: 1,
        },
      ];
    });
  };

  const increaseQty = (foodId) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.foodId === foodId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decreaseQty = (foodId) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.foodId === foodId ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (foodId) => {
    setCartItems((prev) => prev.filter((item) => item.foodId !== foodId));
  };

  const clearCart = () => setCartItems([]);

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cartItems]
  );

  const totalCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const value = {
    cartItems,
    addToCart,
    increaseQty,
    decreaseQty,
    removeFromCart,
    clearCart,
    subtotal,
    total: subtotal,
    totalCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
