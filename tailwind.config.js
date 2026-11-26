/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        petrol: {
          DEFAULT: '#073B43',
          dark: '#052C32',
          light: '#0D525D',
        },
        charcoal: {
          DEFAULT: '#172A30',
          muted: '#3A4E55',
        },
        ivory: {
          DEFAULT: '#F5EFE4',
          light: '#FAF7F2',
          dark: '#EAE1D0',
        },
        champagne: {
          DEFAULT: '#C9A45C',
          light: '#D9BC82',
          dark: '#B08B42',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
