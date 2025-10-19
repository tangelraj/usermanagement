import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    // Provide an explicit empty PostCSS config so Vite doesn't load postcss.config.* from the project root
    postcss: {},
  },
})
