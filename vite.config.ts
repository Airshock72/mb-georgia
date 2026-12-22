import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

// GitHub Pages serves the project from /<repo-name>/. Use '/' with a custom domain.
export default defineConfig({
  base: '/mb-georgia/',
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { src: fileURLToPath(new URL('./src', import.meta.url)) }
  }
})
