import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  base: '/AutoLP/',
  build: {
    // Optimize for search engines & performance
    rollupOptions: isSsrBuild
      ? {}
      : {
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
}))
