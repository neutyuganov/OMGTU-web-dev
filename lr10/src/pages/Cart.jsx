import { Link } from 'react-router-dom';
import { useCartContext } from '../context/cart.js';
import Summary from '../components/Summary.jsx';
import Image from '../components/Image.jsx';
import { money } from '../utils/formatters.js';
import s from '../components/Order.module.css';

export default function Cart() {
  const { items, change, remove, clear } = useCartContext();
  if (!items.length) return <main><h1>Корзина пуста</h1><Link to="/">В каталог</Link></main>;
  return (
    <>
      <main>
        <h1>Корзина</h1>
        {items.map(({ productId, title, image, price, quantity }) => (
          <article key={productId} className={s.item}>
            <Image src={image} title={title} />
            <h2><Link to={'/product/' + productId} state={{ from: '/cart' }}>{title}</Link></h2>
            <div className={s.controls}>
              <button aria-label={'Уменьшить ' + title} disabled={quantity === 1} onClick={() => change(productId, -1)}>−</button>
              {quantity}
              <button aria-label={'Увеличить ' + title} onClick={() => change(productId, 1)}>+</button>
            </div>
            <strong>{money(price * quantity)}</strong>
            <button className={s.remove} onClick={() => remove(productId)}>Удалить</button>
          </article>
        ))}
        <button className={s.remove} onClick={clear}>Очистить корзину</button>
      </main>
      <Summary><Link to="/checkout">К оформлению</Link></Summary>
    </>
  );
}
