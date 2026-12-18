export default function Status({ result }) {
  if (result.status === 'error') return (
    <div><p role="alert">Не удалось загрузить товары</p>
      <button onClick={result.retry}>Повторить</button>
    </div>
  );
  return <p role="status">{result.status === 'idle' ? 'Поиск…' : 'Загрузка…'}</p>;
}
