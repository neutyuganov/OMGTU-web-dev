import { useState } from 'react';
import MovieCard from '../components/MovieCard.jsx';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [status, setStatus] = useState('idle'); // idle, loading, error, success
  const [error, setError] = useState(null);

  const fetchMovies = async (query) => {
    if (status === 'loading') return;
    if (!query.trim()) {
      setMovies([]);
      setStatus('idle');
      setError(null);
      return;
    }

    setStatus('loading');
    setError(null);

    try {
      const apiKey = import.meta.env.VITE_OMDB_API_KEY;
      if (!apiKey) throw new Error('Укажите API-ключ OMDb в .env.local');

      const res = await fetch(
        `https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${apiKey}`
      );
      if (!res.ok) throw new Error('Ошибка сети');

      const data = await res.json();

      if (data.Error) {
        // OMDb возвращает { Error: "String" }, если ничего не найдено
        setMovies([]);
        setStatus('error');
        setError('Ничего не найдено');
        return;
      }
      setMovies(data.Search || []);
      setStatus('success');
    } catch (err) {
      setMovies([]);
      setStatus('error');
      setError(err.message);
    }
  };

  return (
    <>
      <input value={query} onChange={e => setQuery(e.target.value)} />
      <button onClick={() => fetchMovies(query)} disabled={status === 'loading'}>Найти</button>

      {status === 'idle' && (
        <p>Введите название фильма и нажмите «Найти».</p>
      )}

      {status === 'loading' && <p>Загрузка...</p>}

      {status === 'error' && (
        <div className="error">
          <p>Ошибка: {error}</p>
        </div>
      )}

      {status === 'success' && movies.length === 0 && (
        <p>Ничего не найдено по вашему запросу.</p>
      )}

      {status === 'success' && movies.length > 0 && (
        <div className="movie-list">
          {movies.map(movie => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </>
  );
}
