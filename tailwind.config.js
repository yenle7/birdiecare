/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        coral: {
          50:  '#FAECE7',
          100: '#F5C4B3',
          400: '#D85A30',
          700: '#993C1D',
          800: '#712B13',
          900: '#4A1B0C',
        },
        sand: {
          50:  '#F1EFE8',
          100: '#D3D1C7',
        },
        amber: {
          50:  '#FAEEDA',
          700: '#854F0B',
          800: '#633806',
          900: '#412402',
        },
        teal: {
          50:  '#E1F5EE',
          200: '#5DCAA5',
          400: '#1D9E75',
          700: '#0F6E56',
        },
        ink: {
          DEFAULT: '#1A1715',
          2: '#5F5C58',
          3: '#908D88',
        },
        bg: '#FBFAF7',
        line: 'rgba(26, 23, 21, 0.10)',
        'line-2': 'rgba(26, 23, 21, 0.20)',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Geist', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        sans: ['Geist', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      maxWidth: {
        page: '1080px',
      },
      borderRadius: {
        pill: '999px',
      },
    },
  },
  plugins: [],
}
