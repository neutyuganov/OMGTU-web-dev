const STORAGE_KEY = 'todos';
const MOCK_DELAY_MS = 250;

export function readStoredTodos() {
  const saved = localStorage.getItem(STORAGE_KEY);
  try {
    const data = saved ? JSON.parse(saved) : [];
    return Array.isArray(data) ? data.filter(t => t && typeof t.text === 'string') : [];
  } catch {
    return [];
  }
}
function createAbortError() { return new DOMException('Поиск отменён', 'AbortError'); }

export function searchTodos(query, { signal } = {}) {
  const normalized = query.trim().toLowerCase();
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(createAbortError());
    console.info(`[API] searchTodos("${normalized}")`);

    const onAbort = () => { clearTimeout(timerId); reject(createAbortError()); };
    const timerId = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      let todos;
      try {
        todos = readStoredTodos();
      } catch {
        reject(new Error('Не удалось выполнить поиск задач'));
        return;
      }
      const matched = normalized
        ? todos.filter((todo) => todo.text.toLowerCase().includes(normalized))
        : todos;
      resolve(matched);
    }, MOCK_DELAY_MS);

    signal?.addEventListener('abort', onAbort, { once: true });
  });
}
