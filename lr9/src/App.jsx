import { useEffect, useState } from 'react';
import TodoForm from './components/TodoForm.jsx';
import TodoFilters from './components/TodoFilters.jsx';
import TodoList from './components/TodoList.jsx';
import './App.css';

export default function App() {
  // Ленивая инициализация
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem('todos');
      const data = saved ? JSON.parse(saved) : [];
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  });
  const [filter, setFilter] = useState('all');

  // Сохранение при изменении
  useEffect(() => {
    const data = JSON.stringify(todos);
    localStorage.setItem('todos', data);
  }, [todos]);

  const addTodo = (text) => setTodos([...todos, { id: Date.now(), text, completed: false }]);
  const toggleTodo = (id) => setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  const editTodo = (id, text) => setTodos(todos.map(t => t.id === id ? { ...t, text } : t));
  const deleteTodo = (id) => setTodos(todos.filter(t => t.id !== id));

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <main>
      <h1>ToDo-лист</h1>
      <TodoForm onAdd={addTodo} />
      <TodoFilters filter={filter} onChange={setFilter} />
      <TodoList todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} onEdit={editTodo} />
    </main>
  );
}
