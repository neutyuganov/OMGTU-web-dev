import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import SearchPage from './pages/SearchPage.jsx';

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/search" element={<SearchPage />} />
      </Routes>
    </div>
  );
}
import HomePage from './pages/HomePage.jsx';
