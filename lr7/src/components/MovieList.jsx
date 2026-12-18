import MovieCard from './MovieCard.jsx';
import useOmdb from '../useOmdb.js';

export default function MovieList({ query }) {
  const { data, loading, error } = useOmdb('s=' + encodeURIComponent(query));
  if (loading) return <p>Загрузка...</p>;
  if (error) return <p className="error" role="alert">Ошибка: {error}</p>;
  if (!data.Search.length) return <p>Ничего не найдено по вашему запросу.</p>;

  return (
    <div className="movie-list">
      {data.Search.map(movie => <MovieCard key={movie.imdbID} movie={movie} />)}
    </div>
  );
}
