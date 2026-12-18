export default function TodoSearch({ value, onChange, isSearching }) {
  return (
    <div className="todo-search">
      <div className="todo-search-field">
        <input type="search" className="todo-search-input" aria-label="Поиск по задачам"
          placeholder="Поиск по задачам" value={value} onChange={e => onChange(e.target.value)} />
        <span className="search-status" aria-live="polite">{isSearching && 'Поиск...'}</span>
      </div>
      {value !== '' && <button onClick={() => onChange('')}>Очистить</button>}
    </div>
  );
}
