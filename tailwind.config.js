/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      colors: {
        era: {
          bg: 'var(--bg-primary)',
          surface: 'var(--bg-secondary)',
          ink: 'var(--text-primary)',
          muted: 'var(--text-muted)',
          accent: 'var(--accent-warm)',
          line: 'var(--border-hairline)',
        }
      }
    },
  },
  plugins: [],
}
