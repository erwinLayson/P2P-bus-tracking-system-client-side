import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/P2P-bus-tracking-System/',
  plugins: [react()],
})
