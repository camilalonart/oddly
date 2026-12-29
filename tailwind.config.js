/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FCF9F2',
          100: '#F7F1E3',
          200: '#ECE2CC',
          300: '#DDD0B4',
        },
        clay: {
          900: '#2E251F',
          800: '#42352C',
          700: '#5C4B3E',
          500: '#85705F',
          300: '#B8A695',
        },
        moss: {
          100: '#E5EFE2',
          300: '#A9C4A0',
          500: '#5E8557',
          600: '#4B6D45',
          700: '#3B5636',
        },
        skycraft: {
          100: '#E3EFF5',
          300: '#A2C6DA',
          500: '#4F84A3',
          600: '#3E6B86',
        },
        ochre: {
          100: '#F8ECD1',
          300: '#E7C77A',
          500: '#C99630',
          600: '#A87A20',
        },
        terracotta: {
          100: '#F7E5DC',
          300: '#DFAA90',
          500: '#C26743',
          600: '#A35131',
        },
        violetcraft: {
          100: '#ECE8F3',
          300: '#C2B4D6',
          500: '#766194',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', '"Georgia"', 'serif'],
        sans: ['"Nunito"', '"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        clay: '0 4px 0 rgba(66, 53, 44, 0.16), 0 10px 24px -10px rgba(66, 53, 44, 0.22)',
        'clay-sm': '0 3px 0 rgba(66, 53, 44, 0.14), 0 4px 10px -4px rgba(66, 53, 44, 0.18)',
        'clay-pressed': '0 1px 0 rgba(66, 53, 44, 0.16)',
        paper: '0 12px 30px -16px rgba(66, 53, 44, 0.24), 0 1px 0 rgba(255, 255, 255, 0.7) inset',
      },
      borderRadius: {
        pebble: '1.25rem',
        card: '1.5rem',
      },
    },
  },
  plugins: [],
};
