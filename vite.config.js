import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  base: '/My-Note/', // 這是為了對應你的 GitHub 倉庫名稱，確保路徑正確
})