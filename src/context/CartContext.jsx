import { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const value = useMemo(
    () => ({
      items,
      itemCount: items.reduce((total, item) => total + item.quantity, 0),
      subtotal: items.reduce((total, item) => total + item.price * item.quantity, 0),
      addItem: (product) => {
        setItems((currentItems) => {
          const existingItem = currentItems.find((item) => item.id === product.id);

          if (existingItem) {
            return currentItems.map((item) =>
              item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            );
          }

          return [...currentItems, { ...product, quantity: 1 }];
        });
      },
      removeItem: (productId) => {
        setItems((currentItems) => currentItems.filter((item) => item.id !== productId));
      },
      updateQuantity: (productId, quantity) => {
        if (quantity < 1) {
          return;
        }

        setItems((currentItems) =>
          currentItems.map((item) => (item.id === productId ? { ...item, quantity } : item))
        );
      },
      clearCart: () => setItems([]),
    }),
    [items]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used inside CartProvider');
  }

  return context;
}