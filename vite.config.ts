import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  
  base: '/lol-generator/',
  build: {
    outDir: 'docs',
  },
})