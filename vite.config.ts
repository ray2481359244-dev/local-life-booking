import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true' ? '/local-life-booking/' : '/',
  plugins: [vue()],
  server: {
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
})
