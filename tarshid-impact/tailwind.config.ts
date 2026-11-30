import type { Config } from 'tailwindcss';
const c = (v: string) => `rgb(var(--c-${v}) / <alpha-value>)`;
export default {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: c('bg'), surface: c('surface'), surface2: c('surface2'), ink: c('ink'), muted: c('muted'), line: c('line'),
        forest: c('forest'), emerald: c('emerald'), mint: c('mint'), sand: c('sand'), gold: c('gold'), charcoal: c('charcoal'),
        warn: c('warn'),
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        display: ['var(--font-display)'],
      },
      maxWidth: { page: '1280px' },
      boxShadow: { card: '0 1px 2px rgb(0 0 0 / 0.04), 0 8px 24px -12px rgb(0 0 0 / 0.18)' },
    },
  },
  plugins: [],
} satisfies Config;
