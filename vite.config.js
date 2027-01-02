import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import imagePipeline from './scripts/image-pipeline.mjs'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [imagePipeline({
    largeImages: [
      'src/assets/images/DecalDoiMau/ddm-vnill4.jpg',
      'src/assets/images/DecalDoiMau/ddm-vnill1.jpg',
      'src/assets/images/demo/home/mainhome.jpg',
      'src/assets/images/Detailing/detailing-6.jpg',
      'src/assets/images/PCN/pcn-vkool1.jpg',
      'src/assets/images/PPF/ppf-vkool1.jpg',
      'src/assets/images/AmThanh/loa1.jpg',
      'src/assets/images/NoiThat/nt-bocda2.jpg',
      'src/assets/images/CachAm/ca-san1.jpg',
      'src/assets/images/NgoaiThat/ngth-bodykit2.jpg',
      'src/assets/images/KhungGam/kg-phuoc1.jpg',
      'src/assets/images/Phukien-Thietbi/pk-manhinh3.jpg',
    ],
  }), react()],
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
