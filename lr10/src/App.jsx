import { Route, Routes, Link, NavLink, Outlet } from 'react-router-dom';
import CartProvider from './context/CartProvider.jsx';
import { useCartContext } from './context/cart.js';
import Catalog from './pages/Catalog.jsx';
import Product from './pages/Product.jsx';
import Cart from './pages/Cart.jsx';
import Checkout from './pages/Checkout.jsx';
import styles from './Layout.module.css';

function Layout() {
  const { count } = useCartContext();
  return (
    <div className={styles.layout}>
      <header>
        <Link className={styles.logo} to="/"><img src="/favicon.svg" alt="" />pixelport</Link>
        <nav>
          <NavLink to="/">Каталог</NavLink>
          <NavLink to="/cart">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M2 3h3l3 13h11l3-9H6M9 20h.3M18 20h.3" />
            </svg>
            Корзина <span>{count}</span>
          </NavLink>
        </nav>
      </header>
      <Outlet />
      <footer><span>© Pixelport</span><Link to="/">Каталог</Link><Link to="/cart">Корзина</Link></footer>
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Catalog />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<main><h1>404 · Страница не найдена</h1><Link to="/">В каталог</Link></main>} />
        </Route>
      </Routes>
    </CartProvider>
  );
}
