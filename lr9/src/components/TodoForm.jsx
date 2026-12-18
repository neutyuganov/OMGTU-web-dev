import { useState } from 'react';
import { MAX_TODO_LENGTH, validateTodoTitle } from '../utils/todoValidation.js';

export default function TodoForm({ onAdd }) {
  const [text, setText] = useState('');
  const [touched, setTouched] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const error = validateTodoTitle(text);
  const isTooLong = text.length > MAX_TODO_LENGTH;
  const isNearLimit = text.length >= MAX_TODO_LENGTH - 15 && !isTooLong;
  const showError = Boolean(error) && (isTooLong || touched || hasSubmitted);
  const describedBy = showError ? 'todo-form-error todo-form-counter' : 'todo-form-counter';

  function handleSubmit(e) {
    e.preventDefault();
    if (error) {
      setHasSubmitted(true);
      return;
    }
    onAdd(text.trim());
    setText('');
    setTouched(false);
    setHasSubmitted(false);
  }

  return (
    <form className="todo-form-wrapper" onSubmit={handleSubmit} noValidate>
      <input className={showError ? 'todo-input is-invalid' : 'todo-input'}
        value={text} onChange={e => setText(e.target.value)}
        onBlur={() => setTouched(true)} aria-label="Текст новой задачи"
        placeholder="Текст новой задачи" aria-invalid={showError} aria-describedby={describedBy} />
      <button type="submit" disabled={isTooLong}>Добавить</button>
      <div className="todo-form-meta">
        {showError && <p className="form-error" id="todo-form-error" role="alert">{error}</p>}
        <span id="todo-form-counter" className={'char-counter' + (isTooLong ? ' is-over' : isNearLimit ? ' is-near' : '')}>
          {text.length} / {MAX_TODO_LENGTH}
        </span>
      </div>
    </form>
  );
}
