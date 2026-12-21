import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// The site is served from https://darmanibenjamin.github.io/eportfolio/
export default defineConfig({
  base: '/eportfolio/',
  plugins: [react(), tailwindcss()],
})
