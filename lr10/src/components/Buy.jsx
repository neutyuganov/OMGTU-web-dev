import { useCartContext } from '../context/cart.js';

export default function Buy({ product }) {
  const { add, items } = useCartContext();
  const item = items.find(i => i.productId === product.id);
  return (
    <button disabled={!product.inStock} onClick={() => add(product)}>
      {!product.inStock ? 'Нет в наличии' : item ? 'Добавить ещё · ' + item.quantity : 'В корзину'}
    </button>
  );
}
