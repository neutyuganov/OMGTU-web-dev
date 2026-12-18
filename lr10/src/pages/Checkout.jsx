import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCartContext } from '../context/cart.js';
import { validateOrder, COMMENT_LIMIT } from '../utils/validators.js';
import Summary from '../components/Summary.jsx';
import s from '../components/Order.module.css';

const initial = { fullName: '', email: '', phone: '', deliveryType: '', address: '', comment: '' };
const labels = {
  fullName: 'Имя и фамилия', email: 'Электронная почта', phone: 'Телефон',
  deliveryType: 'Способ получения', address: 'Адрес доставки', comment: 'Комментарий к заказу',
};

export default function Checkout() {
  const { count, clear } = useCartContext();
  const [draft, setDraft] = useState(initial);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [done, setDone] = useState(false);
  const errors = validateOrder(draft);

  function submit(e) {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) {
      e.currentTarget.elements.namedItem(Object.keys(errors)[0])?.focus();
      return;
    }
    setDone(true);
    setDraft(initial);
    clear();
  }

  if (!count) return (
    <main>
      <h1>{done ? 'Учебный заказ оформлен' : 'Корзина пуста'}</h1>
      <Link to="/">В каталог</Link>
    </main>
  );

  return (
    <>
      <main>
        <h1>Оформление заказа</h1>
        <form className={s.form} noValidate onSubmit={submit}>
          {Object.entries(labels).map(([name, label]) => {
            if (name === 'address' && draft.deliveryType === 'pickup') return null;
            const comment = name === 'comment';
            const error = (touched[name] || submitted || comment) && errors[name];
            const ids = [error && name + '-error', comment && 'counter'].filter(Boolean);
            const props = {
              id: name, name, value: draft[name],
              onChange: e => setDraft({ ...draft, [name]: e.target.value }),
              onBlur: () => setTouched(prev => ({ ...prev, [name]: true })),
              'aria-invalid': Boolean(error),
              'aria-describedby': ids.join(' ') || undefined,
              required: !comment,
            };
            return (
              <div key={name}>
                <label htmlFor={name}>{label}</label>
                {comment ? <textarea {...props} rows={3} /> :
                  name === 'deliveryType' ? (
                    <select {...props}>
                      <option value="">Выберите способ</option>
                      <option value="courier">Курьер</option>
                      <option value="pickup">Самовывоз</option>
                    </select>
                  ) : <input {...props} type={name === 'email' ? 'email' : name === 'phone' ? 'tel' : 'text'} />}
                {error && <p role="alert" id={name + '-error'}>{error}</p>}
                {comment && <small id="counter">{draft.comment.length} / {COMMENT_LIMIT}</small>}
              </div>
            );
          })}
          <p>Учебная форма. Используйте вымышленные данные. Оплата и доставка не выполняются.</p>
          <button type="submit" disabled={Boolean(errors.comment)}>Оформить заказ</button>
        </form>
      </main>
      <Summary><Link to="/cart">Изменить корзину</Link></Summary>
    </>
  );
}
