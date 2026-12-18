import { useState } from 'react';
import { validateTodoTitle } from '../utils/todoValidation.js';

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [draft, setDraft] = useState(null);

  if (draft !== null) {
    const error = validateTodoTitle(draft);
    const errorId = 'edit-error-' + todo.id;

    function save(e) {
      e.preventDefault();
      if (error) return;
      onEdit(todo.id, draft.trim());
      setDraft(null);
    }

    return (
      <li>
        <form className="todo-edit" onSubmit={save} noValidate>
          <input autoFocus aria-label="Название задачи" value={draft}
            className={error ? 'todo-edit-input is-invalid' : 'todo-edit-input'}
            aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined}
            onChange={e => setDraft(e.target.value)} />
          <button type="submit" disabled={Boolean(error)}>Сохранить</button>
          <button type="button" onClick={() => setDraft(null)}>Отмена</button>
          {error && <p id={errorId} role="alert" className="form-error">{error}</p>}
        </form>
      </li>
    );
  }

  return (
    <li>
      <input type="checkbox" aria-label={todo.text} checked={todo.completed}
        onChange={() => onToggle(todo.id)} />
      <span onDoubleClick={() => setDraft(todo.text)}>{todo.text}</span>
      <button onClick={() => setDraft(todo.text)}>Изменить</button>
      <button onClick={() => onDelete(todo.id)}>Удалить</button>
    </li>
  );
}
