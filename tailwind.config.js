/** @type {import('tailwindcss').Config} */
const c = (v) => `rgb(var(--${v}) / <alpha-value>)`

module.exports = {
  content: ['./app/**/*.{js,jsx,mdx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        bg: c('bg'), surface: c('surface'), fg: c('fg'), muted: c('muted'),
        accent: c('accent'), 'accent-2': c('accent-2'),
        line: 'rgb(var(--line))',
      },
    },
  },
  plugins: [],
}
