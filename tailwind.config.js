/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0F0D0B',
        carbon: '#1F1D1A',
        paper: '#F2ECDF',
        manila: '#C4B896',
        dust: '#8B7F6B',
        stamp: '#D93A26',
        stampDark: '#A82A1B',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Space Grotesk', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      fontWeight: {
        extralight: '200',
      },
    },
  },
  plugins: [],
};
