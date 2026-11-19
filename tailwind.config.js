/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: '#FAFAF8',
        ink: '#111111',
        muted: '#777777',
        rule: '#E5E5E5',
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
