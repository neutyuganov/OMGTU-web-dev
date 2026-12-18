import { Route, Routes, Link, NavLink, Outlet } from 'react-router-dom';
import { useProducts } from './hooks/useProducts.js';
import styles from './Layout.module.css';

function Layout() {
  return (
    <div className={styles.layout}>
      <header>
        <Link className={styles.logo} to="/"><img src="/favicon.svg" alt="" />pixelport</Link>
        <nav><NavLink to="/">Каталог</NavLink></nav>
      </header>
      <Outlet />
      <footer>Pixelport · Учебный магазин</footer>
    </div>
  );
}

function Catalog() {
  const { data } = useProducts('');
  return <main><h1>Каталог</h1>{data?.map(p => <p key={p.id}>{p.title}</p>)}</main>;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Catalog />} />
        <Route path="*" element={<main><h1>404 · Страница не найдена</h1><Link to="/">В каталог</Link></main>} />
      </Route>
    </Routes>
  );
}
