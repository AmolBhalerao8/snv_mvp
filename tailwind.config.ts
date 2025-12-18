import type { Config } from 'tailwindcss';

export default {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EEF6FF',
          100: '#D9ECFF',
          200: '#B6D8FF',
          300: '#86BEFF',
          400: '#4D9BFF',
          500: '#1D77FF',
          600: '#0E5FE6',
          700: '#0D4BB8',
          800: '#0F3F93',
          900: '#0F356F'
        },
        accent: {
          50: '#FFF7ED',
          100: '#FFE9CC',
          200: '#FFD199',
          300: '#FFB25C',
          400: '#FF8A1F',
          500: '#F97316',
          600: '#DE5E0C',
          700: '#B94708',
          800: '#933A0E',
          900: '#7A320F'
        }
      },
      boxShadow: {
        soft: '0 12px 30px rgba(2, 6, 23, 0.10)',
        card: '0 10px 28px rgba(2, 6, 23, 0.12)'
      },
      borderRadius: {
        xl: '1rem'
      }
    }
  },
  plugins: [require('@tailwindcss/typography')]
} satisfies Config;
