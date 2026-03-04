import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 8082,
    proxy: {
      // keep the `/api` prefix so the backend sees the same path it would
      // normally serve. previously the rewrite stripped `/api` which could
      // result in 404s if the server routes are mounted under `/api`.
      '/api': {
        target: 'http://localhost:8081',
        changeOrigin: true,
        // no rewrite – preserve path
        // rewrite: (path) => path,  // default behaviour
      },
    },
  },
})
