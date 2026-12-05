import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // The repo name ends with a dot, so the live site path does too.
  base: '/abdulrazaqkhan6070.github.io./',
})