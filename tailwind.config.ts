import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#4F46E5',
          50: '#F4F4FB',
          100: '#E6E5F5',
          200: '#C9C7EA',
          300: '#9B96E8',
          400: '#6760DC',
          500: '#2A1FE0',
          600: '#2219B3',
          700: '#1B148F',
          800: '#1F1B60',
          900: '#161344',
          950: '#0D0B28',
        },
        secondary: {
          DEFAULT: '#468CE5',
          50: '#F4F7FB',
          100: '#E5ECF5',
          200: '#C7D7EA',
          300: '#96BAE8',
          400: '#6097DC',
          500: '#1F74E0',
          600: '#195DB3',
          700: '#144A8F',
          800: '#1B3960',
          900: '#132844',
          950: '#0B1828',
        },
        accent: {
          DEFAULT: '#9E46E5',
          50: '#F8F4FB',
          100: '#EEE5F5',
          200: '#DBC7EA',
          300: '#C496E8',
          400: '#A560DC',
          500: '#8A1FE0',
          600: '#6E19B3',
          700: '#58148F',
          800: '#411B60',
          900: '#2E1344',
          950: '#1B0B28',
        },
        neutral: {
          50: '#F9F9FA',
          100: '#F4F4F6',
          200: '#E3E3E8',
          300: '#CCCCD6',
          400: '#9A99AE',
          500: '#6A6883',
          600: '#4C4B5E',
          700: '#393947',
          800: '#22222B',
          900: '#15141A',
          950: '#09090B',
        },
      },
      fontFamily: {
        heading: ['Space Grotesk', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'slide-in-left': 'slideInLeft 0.6s ease-out forwards',
        'slide-in-right': 'slideInRight 0.6s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
        'gradient': 'gradient 8s ease infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideInLeft: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slideInRight: {
          '0%': { opacity: '0', transform: 'translateX(30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
}
export default config
