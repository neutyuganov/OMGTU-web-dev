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
  const [searchResults, setSearchResults] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [filter, setFilter] = useState('all');

  // Сохранение при изменении
  useEffect(() => {
    const data = JSON.stringify(todos);
    localStorage.setItem('todos', data);
  }, [todos]);

  const trimmedQuery = searchQuery.trim();
  const debouncedQuery = useDebounce(trimmedQuery, 300);

  useEffect(() => {
    if (!debouncedQuery) {
      setSearchResults(null);
      setIsSearching(false);
      setSearchError('');
      return undefined;
    }
    const controller = new AbortController();
    setIsSearching(true);
    setSearchError('');

    searchTodos(debouncedQuery, { signal: controller.signal })
      .then((matched) => {
        setSearchResults(matched);
        setIsSearching(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setSearchError(err.message || 'Не удалось выполнить поиск задач');
        setIsSearching(false);
      });

    return () => controller.abort();
  }, [debouncedQuery]);
  const isSearchActive = Boolean(trimmedQuery) && trimmedQuery === debouncedQuery;
  const visibleBaseTodos = useMemo(() => {
    if (!isSearchActive || searchResults === null) return todos;
    const todosById = new Map(todos.map(todo => [todo.id, todo]));
    return searchResults.map(item => todosById.get(item.id)).filter(Boolean);
  }, [isSearchActive, searchResults, todos]);

  function updateTodos(nextTodos) {
    setTodos(nextTodos);
    if (isSearchActive && searchResults !== null) {
      setSearchResults(nextTodos.filter(t => t.text.toLowerCase().includes(debouncedQuery.toLowerCase())));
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
      <TodoSearch value={searchQuery} onChange={setSearchQuery} isSearching={isSearchActive && isSearching} />
      <TodoFilters filter={filter} onChange={setFilter} />
      <TodoList filter={filter} totalCount={todos.length} isSearchActive={isSearchActive && !isSearching}
        searchError={isSearchActive ? searchError : ''} todos={filteredTodos} onToggle={toggleTodo} onDelete={deleteTodo} onEdit={editTodo} />
    </main>
  );
}
