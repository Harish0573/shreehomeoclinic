import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { serveReviews } from './api/reviews.js';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const key = process.env.GOOGLE_PLACES_API_KEY || env.GOOGLE_PLACES_API_KEY;
  const attach = server => {
    server.middlewares.use('/api/reviews', (req, res) => { void serveReviews(req, res, key); });
  };
  return { server: { port: 8082, strictPort: true }, preview: { port: 8082, strictPort: true }, plugins: [react(), { name: 'local-live-reviews', configureServer: attach, configurePreviewServer: attach }] };
});
