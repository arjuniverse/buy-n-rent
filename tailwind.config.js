/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f7f7f8',
          100: '#efeff1',
          200: '#e2e2e6',
          300: '#c9c9d0',
          400: '#9a9aa5',
          500: '#6e6e7a',
          600: '#52525c',
          700: '#3a3a43',
          800: '#26262c',
          900: '#18181b',
        },
        brand: {
          50: '#fff4ef',
          100: '#ffe6da',
          200: '#ffc9b0',
          500: '#e8552d',
          600: '#d1431d',
          700: '#ad3517',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(24,24,27,.04), 0 4px 16px rgba(24,24,27,.06)',
        'card-hover': '0 2px 4px rgba(24,24,27,.06), 0 12px 28px rgba(24,24,27,.10)',
      },
    },
  },
  plugins: [],
};
