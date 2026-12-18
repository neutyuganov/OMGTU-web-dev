export async function fetchProducts(path, signal) {
  const response = await fetch('/api/products' + path, { signal });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error('Каталог временно недоступен');
  return response.json();
}
