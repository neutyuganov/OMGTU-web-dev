export default function Poster({ movie }) {
  const fallback = '/no-poster.svg';
  const src = movie.Poster && movie.Poster !== 'N/A' ? movie.Poster : fallback;
  return (
    <img src={src} alt={movie.Title} onError={e => {
      if (e.currentTarget.getAttribute('src') !== fallback) e.currentTarget.src = fallback;
    }} />
  );
}
