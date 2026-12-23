import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);
const CART_KEY = 'freshbite_exp6_cart';

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (food) => {
    const id = food._id;
    setCartItems((prev) => {
      const found = prev.find((i) => i.foodId === id);
      if (found) {
        return prev.map((i) =>
          i.foodId === id ? { ...i, quantity: i.quantity + 1 } : i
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

  const increaseQty = (foodId) =>
    setCartItems((prev) =>
      prev.map((i) => (i.foodId === foodId ? { ...i, quantity: i.quantity + 1 } : i))
    );

  const decreaseQty = (foodId) =>
    setCartItems((prev) =>
      prev
        .map((i) => (i.foodId === foodId ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0)
    );

  const removeFromCart = (foodId) =>
    setCartItems((prev) => prev.filter((i) => i.foodId !== foodId));

  const clearCart = () => setCartItems([]);

  const subtotal = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [cartItems]
  );

  const totalCount = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.quantity, 0),
    [cartItems]
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        increaseQty,
        decreaseQty,
        removeFromCart,
        clearCart,
        subtotal,
        totalCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
