import { Route, Routes, Link, NavLink, Outlet } from 'react-router-dom';
import Catalog from './pages/Catalog.jsx';
import Product from './pages/Product.jsx';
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

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Catalog />} />
        <Route path="/product/:id" element={<Product />} />
        <Route path="*" element={<main><h1>404 · Страница не найдена</h1><Link to="/">В каталог</Link></main>} />
      </Route>
    </Routes>
  );
}

