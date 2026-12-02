/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-outfit)', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['var(--font-sora)', 'var(--font-outfit)', 'sans-serif'],
      },
      colors: {
        // Light theme with emerald accents
        brand: {
          DEFAULT: '#FFFFFF',
          deep: '#06201A',
          soft: '#F4F9F6',
          glow: '#0F9A6A',
        },
        mist: '#EEF5F1',
        blush: '#FAFCFA',
        ink: '#0B1F18',
        pink: {
          DEFAULT: '#0F9A6A',
          soft: '#12A876',
          deep: '#0A7A56',
        },
        coral: {
          DEFAULT: '#0F9A6A',
          deep: '#0A7A56',
        },
        // Kept as "violet" token name for existing class usage — emerald
        violet: {
          DEFAULT: '#0F9A6A',
          soft: '#0D8F62',
          deep: '#0A7A56',
        },
        lilac: '#34B887',
        teal: {
          DEFAULT: '#0E8F68',
          deep: '#0A7A56',
        },
        sky: '#34B887',
        gold: '#B7791F',
        primary: '#FFFFFF',
        secondary: '#F4F9F6',
        accent: '#0F9A6A',
        sunrise: '#B7791F',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'soft-pulse': {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        'gradient-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out both',
        'soft-pulse': 'soft-pulse 3s ease-in-out infinite',
        'gradient-shift': 'gradient-shift 8s ease infinite',
      },
    },
  },
  plugins: [],
}
