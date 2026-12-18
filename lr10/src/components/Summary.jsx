import { useCartContext } from '../context/cart.js';
import { money } from '../utils/formatters.js';
import s from './Order.module.css';

export default function Summary({ children }) {
  const { summary: { subtotal, discount, vat, total } } = useCartContext();
  return (
    <aside className={s.panel}>
      <h2>Ваш заказ</h2>
      <p>Товары <span>{money(subtotal)}</span></p>
      <p>Скидка <span>{money(discount)}</span></p>
      <small>Скидка 5% от 50 000 ₽</small>
      <p><strong>Итого</strong><strong>{money(total)}</strong></p>
      <p>В том числе НДС 20% <span>{money(vat)}</span></p>
      {children}
    </aside>
  );
}
