import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/AutoLP/',
  build: {
    // Optimize for search engines & performance
    rollupOptions: {
      output: {
        // Manual chunks for better caching
        manualChunks: {
          'framer-motion': ['framer-motion'],
          'swiper': ['swiper'],
        },
      },
    },
    // Minify output
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: false,
      },
    },
  },
})