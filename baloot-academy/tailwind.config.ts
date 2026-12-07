import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        felt: {
          50: '#eef7f1',
          100: '#d5ecdd',
          200: '#a9d8bb',
          300: '#74bd93',
          400: '#46a06f',
          500: '#2a8354',
          600: '#1e6943',
          700: '#185437',
          800: '#13432c',
          900: '#0e3322',
          950: '#082015',
        },
        gold: { 300: '#f3d98b', 400: '#e9c45a', 500: '#d4a72c', 600: '#b08518' },
        suitred: '#c8202f',
      },
      fontFamily: {
        sans: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 2px 6px rgba(0,0,0,.35)',
      },
      keyframes: {
        enter: { '0%': { opacity: '0', transform: 'translateY(10px)' }, '100%': { opacity: '1', transform: 'none' } },
        pop: { '0%': { transform: 'scale(.92)', opacity: '0' }, '100%': { transform: 'scale(1)', opacity: '1' } },
      },
      animation: {
        enter: 'enter .35s ease-out both',
        pop: 'pop .25s ease-out both',
      },
    },
  },
  plugins: [],
};
export default config;
