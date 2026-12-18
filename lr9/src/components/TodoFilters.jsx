const filters = { all: 'Все', active: 'Активные', completed: 'Выполненные' };

export default function TodoFilters({ filter, onChange }) {
  return (
    <div className="filters">
      {Object.entries(filters).map(([value, label]) => (
        <button key={value} aria-pressed={filter === value} onClick={() => onChange(value)}>
          {label}
        </button>
      ))}
    </div>
  );
}
