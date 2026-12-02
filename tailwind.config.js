/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F5EDE0',
          light: '#FAF5EC',
          warm: '#EFE2CE',
          tan: '#C9AA74',
        },
        espresso: {
          DEFAULT: '#2B2118',
          deep: '#1F160F',
          roast: '#332215',
          muted: '#5C4938',
        },
        amber: {
          cheddar: '#F2A922',
          mustard: '#E59B18',
          ember: '#D95D1E',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Oswald"', 'sans-serif'],
        mono: ['"Space Grotesk"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
