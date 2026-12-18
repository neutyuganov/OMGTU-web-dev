import { useEffect, useMemo, useState } from 'react';
import { readStoredTodos, searchTodos } from './api/todosApi.js';
import { useDebounce } from './hooks/useDebounce.js';
import TodoSearch from './components/TodoSearch.jsx';
import TodoForm from './components/TodoForm.jsx';
import TodoFilters from './components/TodoFilters.jsx';
import TodoList from './components/TodoList.jsx';
import './App.css';

export default function App() {

  const [todos, setTodos] = useState(readStoredTodos);
  const [searchQuery, setSearchQuery] = useState('');
  const [response, setResponse] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const trimmedQuery = searchQuery.trim();
  // Отличаем повторный ввод того же слова после очистки от предыдущего запроса.
  const request = useMemo(() => ({ query: trimmedQuery }), [trimmedQuery]);
  const debounced = useDebounce(request, 300);
  const isSearchActive = Boolean(trimmedQuery);
  const current = response?.request === request ? response : null;
  const isSearching = isSearchActive && !current;
  const searchResults = current?.items;
  const searchError = current?.error || '';

  useEffect(() => {
    if (!request.query || request !== debounced) return;
    const controller = new AbortController();
    searchTodos(request.query, { signal: controller.signal })
      .then(items => setResponse({ request, items }))
      .catch(err => {
        if (err.name !== 'AbortError') {
          setResponse({ request, error: err.message || 'Не удалось выполнить поиск задач' });
        }
      });
    return () => controller.abort();
  }, [request, debounced]);
  const visibleBaseTodos = useMemo(() => {
    if (!isSearchActive) return todos;
    if (!searchResults) return [];
    const todosById = new Map(todos.map(todo => [todo.id, todo]));
    return searchResults.map(item => todosById.get(item.id)).filter(Boolean);
  }, [isSearchActive, searchResults, todos]);

  function updateTodos(nextTodos) {
    setTodos(nextTodos);
    if (searchResults) {
      const items = nextTodos.filter(t => t.text.toLowerCase().includes(trimmedQuery.toLowerCase()));
      setResponse({ request, items });
    }
  }

  const addTodo = (text) => updateTodos([...todos, { id: Date.now(), text, completed: false }]);
  const toggleTodo = (id) => setTodos(todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  const editTodo = (id, text) => updateTodos(todos.map(t => t.id === id ? { ...t, text } : t));
  const deleteTodo = (id) => setTodos(todos.filter(t => t.id !== id));

  const filteredTodos = visibleBaseTodos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <main>
      <h1>ToDo-лист</h1>
      <TodoForm onAdd={addTodo} />
      <TodoSearch value={searchQuery} onChange={setSearchQuery} isSearching={isSearching} />
      <TodoFilters filter={filter} onChange={setFilter} />
      {!isSearching && <TodoList filter={filter} totalCount={todos.length} isSearchActive={isSearchActive}
        searchError={isSearchActive ? searchError : ''} todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} onEdit={editTodo} />}
    </main>
  );
}

