import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { ink: '#0a0a0a', paper: '#f1f0e9', acid: '#c6ff00' },
      fontFamily: { display: ['var(--font-syne)'], body: ['var(--font-inter)'] },
      screens: { '3xl': '1920px' },
      keyframes: { crawl: { to: { transform: 'translateX(-50%)' } } },
      animation: { crawl: 'crawl 28s linear infinite' },
    },
  },
} satisfies Config;
