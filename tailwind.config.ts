import type { Config } from 'tailwindcss'

export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
  ],
  theme: {
    extend: {
      colors: {
        'n-bg': '#ffffff',
        'n-bg-secondary': '#f7f6f3',
        'n-bg-hover': '#f1f0ed',
        'n-border': '#e3e2e0',
        'n-border-hover': '#d3d2ce',
        'n-text': '#37352f',
        'n-text-light': '#787774',
        'n-text-lighter': '#9b9a97',
        'n-accent': '#2383e2',
        'n-accent-hover': '#1a6dc9',
        'n-accent-light': '#e8f3ff',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Helvetica', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
