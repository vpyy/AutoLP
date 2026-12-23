/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg:      '#FFFFFF',
          surface: '#F5F5F5',
          accent:  '#D71920',
          dark:    '#B01018',
          text:    '#1A1A1A',
          muted:   '#595959',
          border:  '#E5E5E5',
        },
      },
      fontFamily: {
        sans:    ['Google Sans', 'system-ui', 'sans-serif'],
        display: ['Google Sans', 'system-ui', 'sans-serif'],
      },
      screens: {
        xs:   '480px',
        sm:   '640px',
        md:   '768px',
        lg:   '1024px',
        xl:   '1280px',
        '2xl':'1440px',
      },
    },
  },
  plugins: [],
}
