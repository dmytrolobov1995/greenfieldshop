import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
export default defineConfig(({ mode }) => ({
  base: loadEnv(mode, '.', 'PAGES_BASE').PAGES_BASE || '/',
  plugins: [react()],
}))
