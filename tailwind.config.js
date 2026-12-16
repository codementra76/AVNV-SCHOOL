/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0B1F3A',
          light: '#132E53',
          dark: '#061224',
          950: '#040D1A',
        },
        gold: {
          DEFAULT: '#D4AF37',
          light: '#E8CC6B',
          dark: '#B59024',
        },
        teal: {
          DEFAULT: '#0D9488',
          light: '#14B8A6',
          dark: '#0F766E',
        },
        softgrey: '#F1F5F9',
      },
      fontFamily: {
        display: ['Poppins', 'Noto Sans Telugu', 'sans-serif'],
        sans: ['Inter', 'Noto Sans Telugu', 'sans-serif'],
        telugu: ['Noto Sans Telugu', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        premium: '0 20px 50px -12px rgba(11, 31, 58, 0.14)',
        'premium-dark': '0 20px 50px -12px rgba(0, 0, 0, 0.45)',
        gold: '0 10px 30px -10px rgba(212, 175, 55, 0.35)',
      },
    },
  },
  plugins: [],
};
