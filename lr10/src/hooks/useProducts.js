import { useState, useEffect } from 'react';
import { fetchProducts } from '../api/client.js';

export function useProducts(path) {
  const [attempt, setAttempt] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (path === null) return;
    const controller = new AbortController();
    fetchProducts(path, controller.signal)
      .then(data => {
        if (!controller.signal.aborted) setResult({ path, attempt, data });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ path, attempt, error: true });
      });
    return () => controller.abort();
  }, [path, attempt]);

  if (path === null) return { status: 'idle' };
  if (result?.path !== path || result.attempt !== attempt) return { status: 'loading' };
  if (result.error) return { status: 'error', retry: () => setAttempt(n => n + 1) };
  return { status: 'success', data: result.data };
}
