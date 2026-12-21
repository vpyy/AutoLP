import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/AutoLP/',   // phân biệt hoa thường: đúng "AutoLP"
})