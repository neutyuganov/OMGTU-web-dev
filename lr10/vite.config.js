import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { products } from './products.js';

function setupApi(server) {
  server.middlewares.use('/api/products', (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const query = (url.searchParams.get('q') || '').trim().toLowerCase();
    const id = url.pathname.slice(1);
    const result = id
      ? products.find(product => product.id === id)
      : products.filter(product => product.title.toLowerCase().includes(query));
    if (!result) {
      res.writeHead(204);
      res.end();
      return;
    }
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(result));
  });
}

export default defineConfig({
  plugins: [react(), {
    name: 'catalog-api',
    configureServer: setupApi,
    configurePreviewServer: setupApi,
  }],
});
