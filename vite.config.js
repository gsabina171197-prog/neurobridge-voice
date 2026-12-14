import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' sayesinde uygulama Netlify, Vercel ve GitHub Pages'te aynı şekilde çalışır.
export default defineConfig({
  plugins: [react()],
  base: './',
})
