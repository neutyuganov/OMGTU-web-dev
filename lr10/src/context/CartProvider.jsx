import { imagePath } from '../utils/imagePath.js';
import { useState, useEffect, useMemo } from 'react';
import { CartContext } from './cart.js';
import { totals } from '../utils/calculations.js';

const key = 'pixelport.cart';

function loadCart() {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    if (!Array.isArray(data)) return [];
    return data.filter(item => item && typeof item.productId === 'string'
      && typeof item.title === 'string' && Number.isFinite(item.price) && item.price > 0
      && Number.isSafeInteger(item.quantity) && item.quantity > 0)
      .map(item => ({ ...item, image: imagePath(item.productId) }));
  } catch {
    return [];
  }
}

export default function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);
  const summary = useMemo(() => totals(items), [items]);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(items));
    } catch {
      console.warn('Корзина доступна только до перезагрузки');
    }
  }, [items]);

  function add({ id, title, price, image, inStock }) {
    if (!inStock) return;
    setItems(prev => prev.some(i => i.productId === id)
      ? prev.map(i => i.productId === id ? { ...i, quantity: i.quantity + 1 } : i)
      : [...prev, { productId: id, title, price, image, quantity: 1 }]);
  }

  function change(id, delta) {
    setItems(prev => prev.map(i => i.productId === id
      ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i));
  }

  const remove = id => setItems(prev => prev.filter(i => i.productId !== id));
  const clear = () => setItems([]);
  return (
    <CartContext.Provider value={{ items, summary, count, add, change, remove, clear }}>
      {children}
    </CartContext.Provider>
  );
}
