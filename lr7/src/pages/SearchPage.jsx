import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import MovieList from '../components/MovieList.jsx';

export default function SearchPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const query = location.state?.query || '';
  const [text, setText] = useState(query);

  function handleSubmit(event) {
    event.preventDefault();
    navigate('/search', { replace: true, state: { query: text.trim() } });
  }

  return (
    <main>
      <h1>Поиск фильмов</h1>
      <form onSubmit={handleSubmit}>
        <input aria-label="Название фильма" value={text} onChange={e => setText(e.target.value)} />
        <button>Найти</button>
      </form>
      {query ? <MovieList key={location.key} query={query} /> :
        <p>Введите название фильма и нажмите «Найти».</p>}
    </main>
  );
}
