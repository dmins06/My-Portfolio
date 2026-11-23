/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: 'var(--bg-paper)',
        ink: 'var(--text-ink)',
        muted: 'var(--text-muted)',
        rule: 'var(--border-rule)',
      },
      fontFamily: {
        mono: ['"IBM Plex Mono"', '"Space Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        technical: '0.16em',
        editorial: '-0.04em',
      }
    },
  },
  plugins: [],
}
