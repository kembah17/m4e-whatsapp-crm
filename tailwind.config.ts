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
          50: '#F0EFF9',
          100: '#E1E0F4',
          200: '#C6C4E8',
          300: '#A7A3E2',
          400: '#827CD6',
          500: '#4F46E5',
          600: '#3F38B7',
          700: '#302B8A',
          800: '#201D5C',
          900: '#100E2E',
          950: '#080717',
        },
        secondary: {
          DEFAULT: '#9E46E5',
          50: '#F5EFF9',
          100: '#EBE0F4',
          200: '#D8C4E8',
          300: '#C6A3E2',
          400: '#AE7CD6',
          500: '#9E46E5',
          600: '#7E38B7',
          700: '#5F2B8A',
          800: '#3F1D5C',
          900: '#200E2E',
          950: '#100717',
        },
        accent: {
          DEFAULT: '#D4940A',
          50: '#FBF5E6',
          100: '#F7EBCD',
          200: '#EFD79B',
          300: '#E7C369',
          400: '#DFAF37',
          500: '#D4940A',
          600: '#AA7608',
          700: '#7F5906',
          800: '#553B04',
          900: '#2A1E02',
          950: '#150F01',
        },
        neutral: {
          50: '#FAFAFA',
          100: '#F5F5F5',
          200: '#E5E5E5',
          300: '#D4D4D4',
          400: '#A3A3A3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0A0A0A',
        },
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'Playfair Display', 'serif'],
        body: ['var(--font-body)', 'Source Sans 3', 'sans-serif'],
      },
      boxShadow: {
        premium:
          '0 0 0 1px rgba(0,0,0,0.06), 0 1px 1px -0.5px rgba(0,0,0,0.06), 0 3px 3px -1.5px rgba(0,0,0,0.06), 0 6px 6px -3px rgba(0,0,0,0.06), 0 12px 12px -6px rgba(0,0,0,0.06), 0 24px 24px -12px rgba(0,0,0,0.06)',
        'premium-hover':
          '0 0 0 1px rgba(14,63,126,0.04), 0 1px 1px -0.5px rgba(42,51,69,0.04), 0 3px 3px -1.5px rgba(42,51,70,0.04), 0 6px 6px -3px rgba(42,51,70,0.04), 0 12px 12px -6px rgba(14,63,126,0.04), 0 24px 24px -12px rgba(14,63,126,0.04)',
      },
    },
  },
  plugins: [],
}
export default config
