import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Base path is flexible for GitHub Pages (set BASE_PATH=/repo-name/ when needed).
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || '/',
})
