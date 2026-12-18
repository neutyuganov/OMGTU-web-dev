import { Link } from 'react-router-dom';
import Poster from './Poster.jsx';

export default function MovieCard({ movie }) {
  return (
    <article className="movie-card">
      <Link to={'/movie/' + movie.imdbID} state={{ movie }}>
        <Poster movie={movie} />
        <h3>{movie.Title}</h3>
      </Link>
      <p><strong>Год:</strong> {movie.Year}</p>
    </article>
  );
}
