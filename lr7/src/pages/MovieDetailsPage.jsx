import { useLocation, useNavigate, useParams } from 'react-router-dom';
import Poster from '../components/Poster.jsx';
import useOmdb from '../useOmdb.js';

export default function MovieDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const preview = location.state?.movie;
  const { data, loading, error } = useOmdb('i=' + encodeURIComponent(id) + '&plot=full');
  const movie = data || (preview?.imdbID === id ? preview : null);

  return (
    <main>
      <button onClick={() => preview ? navigate(-1) : navigate('/', { replace: true })}>← Назад</button>
      {loading && <p>Загрузка...</p>}
      {error && <p role="alert" className="error">Ошибка: {error}</p>}
      {movie && (
        <article className="details">
          <Poster movie={movie} />
          <div>
            <h1>{movie.Title}</h1>
            <p><strong>Год:</strong> {movie.Year}</p>
            {data && (
              <>
                <p><strong>Жанр:</strong> {data.Genre}</p>
                <p><strong>Режиссёр:</strong> {data.Director}</p>
                <p><strong>В ролях:</strong> {data.Actors}</p>
                <p><strong>IMDb:</strong> {data.imdbRating}</p>
                <p>{data.Plot}</p>
              </>
            )}
          </div>
        </article>
      )}
    </main>
  );
}
