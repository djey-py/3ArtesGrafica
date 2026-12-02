import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    // Permite o host do ambiente de preview (e2b.app) além dos hosts locais.
    allowedHosts: [/.*\.e2b\.app$/, 'localhost'],
  },
  build: {
    outDir: 'dist',
  },
})
