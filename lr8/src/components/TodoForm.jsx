import { useState } from 'react';

export default function TodoForm({ onAdd }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text.trim());
    setText('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input aria-label="Текст новой задачи" placeholder="Текст новой задачи"
        value={text} onChange={(e) => setText(e.target.value)} />
      <button type="submit">Добавить</button>
    </form>
  );
}
