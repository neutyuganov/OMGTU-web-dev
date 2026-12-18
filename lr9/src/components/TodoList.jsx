import TodoItem from './TodoItem.jsx';

export default function TodoList({ todos, onToggle, onDelete, onEdit }) {
  return (
    <>
      {todos.length === 0 && <p>Задач пока нет</p>}
      <ul>
        {todos.map((t) => (
          <TodoItem key={t.id} todo={t} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
        ))}
      </ul>
    </>
  );
}
