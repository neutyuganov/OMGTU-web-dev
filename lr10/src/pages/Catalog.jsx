import Buy from '../components/Buy.jsx';
import { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDebounce } from '../hooks/useDebounce.js';
import { useProducts } from '../hooks/useProducts.js';
import { priceError, amount } from '../utils/validators.js';
import { money } from '../utils/formatters.js';
import Image from '../components/Image.jsx';
import Status from '../components/Status.jsx';
import s from './Catalog.module.css';

const empty = { query: '', category: '', min: '', max: '', available: false };

export default function Catalog() {
  const location = useLocation();
  const navigate = useNavigate();
  const [filters, setFilters] = useState(location.state?.filters || empty);
  const { query, category, min, max, available } = filters;
  const error = priceError(filters);
  const hasFilters = Boolean(query || category || min || max || available);
  const trimmed = query.trim();
  const search = useDebounce(trimmed, 300);
  const result = useProducts(trimmed === search ? '?q=' + encodeURIComponent(search) : null);

  function change(next) {
    setFilters(next);
    navigate('/', { replace: true, state: { filters: next } });
  }
  function update(e) {
    const { name, value, checked, type } = e.target;
    change({ ...filters, [name]: type === 'checkbox' ? checked : value });
  }

  const items = useMemo(() => (result.data || []).filter(p =>
    (!category || p.category === category) && (!available || p.inStock)
    && (!min || p.price >= amount(min)) && (!max || p.price <= amount(max))
  ), [result.data, category, available, min, max]);

  return (
    <main>
      <div className={s.heading}>
        <h1>Консоли и игры</h1>
        <label className={s.search}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="10" cy="10" r="7" /><path d="M15 15l6 6" />
          </svg>
          <input type="search" aria-label="Поиск по названию" placeholder="Поиск по названию"
            value={query} name="query" onChange={update} />
        </label>
      </div>
      <section className={s.filters} aria-label="Фильтры">
        <select name="category" aria-label="Категория" value={category} onChange={update}>
          <option value="">Все категории</option><option>Консоли</option><option>Игры</option>
        </select>
        <div className={s.prices}>
          {['min', 'max'].map((key, index) => {
            const label = index ? 'Цена до' : 'Цена от';
            return <input key={key} name={key} inputMode="decimal" aria-label={label} placeholder={label}
              value={filters[key]} onChange={update} aria-invalid={Boolean(error)}
              aria-describedby={error ? 'price-error' : undefined} />;
          })}
        </div>
        <label><input type="checkbox" name="available" checked={available} onChange={update} />Только в наличии</label>
        <button disabled={!hasFilters} onClick={() => change(empty)}>Сбросить</button>
      </section>
      {error ? <p id="price-error" role="alert">{error}</p> :
        result.status !== 'success' ? <Status result={result} /> :
        !items.length ? <p>Товары не найдены</p> :
        <section className={s.grid} aria-label="Товары">
          {items.map(p => (
            <article key={p.id} className={s.card}>
              <Link to={'/product/' + p.id} state={{ from: location.pathname }}>
                <div className={s.art} data-product={p.id} data-category={p.category}><Image src={p.image} title={p.title} /></div>
                <div className={s.meta}><span data-stock={p.inStock}>{p.inStock ? 'В наличии' : 'Нет в наличии'}</span><span aria-label={'Рейтинг ' + p.rating}>★ {p.rating.toLocaleString('ru-RU')}</span></div>
                <h2>{p.title}</h2>
              </Link>
              <div className={s.buy}><strong>{money(p.price)}</strong><Buy product={p} /></div>
            </article>
          ))}
        </section>}
    </main>
  );
}
