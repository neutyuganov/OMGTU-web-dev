import { useEffect, useState } from 'react';

export default function useOmdb(params) {
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!params) return;
    const controller = new AbortController();

    async function load() {
      try {
        const key = import.meta.env.VITE_OMDB_API_KEY;
        if (!key) throw new Error('Укажите API-ключ OMDb в .env.local');
        const res = await fetch('https://www.omdbapi.com/?' + params + '&apikey=' + encodeURIComponent(key), {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error('Ошибка OMDb (HTTP ' + res.status + ')');
        const data = await res.json();
        if (data.Error) {
          if (params.startsWith('s=') && data.Error === 'Movie not found!') {
            setResult({ params, data: { Search: [] } });
            return;
          }
          throw new Error(params.startsWith('i=') && /not found|incorrect imdb id/i.test(data.Error)
            ? 'Фильм не найден' : data.Error);
        }
        setResult({ params, data });
      } catch (err) {
        if (!controller.signal.aborted) {
          setResult({ params, error: err instanceof TypeError ? 'Ошибка сети' : err.message });
        }
      }
    }

    load();
    return () => controller.abort();
  }, [params]);

  return result?.params === params ? result : { loading: true };
}
