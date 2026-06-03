/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{ts,tsx}', './popup.html', './options.html'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        wa: { green: '#25D366', teal: '#128C7E', dark: '#075E54' },
      },
      fontFamily: { sans: ['Sora', 'system-ui', 'sans-serif'] },
      animation: {
        shimmer: 'shimmer 1.5s ease infinite',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
    },
  },
  plugins: [],
};
