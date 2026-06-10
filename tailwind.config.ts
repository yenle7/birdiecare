import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        coral: '#D85A30',
        sand: '#FAF6EF',
        cream: '#FFFBF5',
        ink: {
          DEFAULT: '#1A1510',
          '2': '#3D3228',
          '3': '#6B5C4E',
          '4': '#9C8E84',
          '5': '#E8E3DB',
        },
        teal: '#3DAB8A',
        amber: '#F0A830',
        'ring-complete': '#3DAB8A',
        'ring-over': '#F0A830',
        'ring-track': '#EDE8E0',
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        sans: ['Geist', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        pill: '100px',
      },
    },
  },
  plugins: [],
}

export default config
