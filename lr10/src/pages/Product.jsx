import Buy from '../components/Buy.jsx';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts.js';
import { money } from '../utils/formatters.js';
import Image from '../components/Image.jsx';
import Status from '../components/Status.jsx';
import s from './Catalog.module.css';

export default function Product() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const result = useProducts('/' + encodeURIComponent(id));
  const p = result.data;
  return (
    <main>
      <button className={s.back} onClick={() => location.state?.from ? navigate(-1) : navigate('/')}>← Назад</button>
      {result.status !== 'success' ? <Status result={result} /> :
        !p || p.id !== id ? <h1>Товар не найден</h1> :
        <article className={s.details}>
          <div className={s.art} data-product={p.id} data-category={p.category}><Image src={p.image} title={p.title} /></div>
          <div>
            <p>{p.category} · ★ {p.rating.toLocaleString('ru-RU')}</p>
            <h1>{p.title}</h1>
            <p>{p.description}</p>
            <p>{p.inStock ? 'В наличии' : 'Нет в наличии'}</p>
            <div className={s.buy}><strong>{money(p.price)}</strong><Buy product={p} /></div>
          </div>
        </article>}
    </main>
  );
}
