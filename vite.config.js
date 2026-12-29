import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
  ],
  server: {
    // Allow the sandbox preview host (subdomains of e2b.app)
    allowedHosts: ['.e2b.app'],
    host: '0.0.0.0',
  },
  preview: {
    allowedHosts: ['.e2b.app'],
    host: '0.0.0.0',
  },
})
