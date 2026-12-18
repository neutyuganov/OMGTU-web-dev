import MovieList from '../components/MovieList.jsx';

export default function HomePage() {
  return (
    <main>
      <h1>Marvel</h1>
      <MovieList query="Marvel" />
    </main>
  );
}
