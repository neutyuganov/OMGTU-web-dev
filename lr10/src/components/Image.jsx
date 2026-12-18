export default function Image({ src, title }) {
  const fallback = '/placeholder.svg';
  return <img src={src || fallback} alt={title} onError={e => {
    if (e.currentTarget.getAttribute('src') !== fallback) e.currentTarget.src = fallback;
  }} />;
}
