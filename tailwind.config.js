// Цвета, шрифты и пути к HTML для сборки Tailwind
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './layout.html', './partials/**/*.html'],
  theme: {
    extend: {
      colors: {
        page: '#1C1C1C',
        surface: '#2B2B2B',
        row: '#404040',
        accent: '#57a38d',
        'accent-btn': '#53a089',
        badge: '#4cb8a8',
        muted: '#b8b8b8',
      },
      maxWidth: {
        page: '1440px',
      },
      fontFamily: {
        sans: ['Onest', 'system-ui', 'sans-serif'],
        display: ['Onder', 'Onest', 'sans-serif'],
      },
    },
  },
  plugins: [],
};