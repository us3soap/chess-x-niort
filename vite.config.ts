import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/', // Pour Surge, utiliser '/' au lieu de '/chess-x-niort/'
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false
  }
})