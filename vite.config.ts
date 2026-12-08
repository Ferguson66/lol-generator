import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // IMPORTANTE: debe coincidir con el nombre de tu repositorio en GitHub.
  // Ejemplo: https://tu-usuario.github.io/lol-generator/
  base: '/lol-generator/',
})
