import { createContext, useContext } from 'react';

export const CartContext = createContext(null);

export function useCartContext() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error('Для корзины нужен CartProvider');
  return cart;
}
