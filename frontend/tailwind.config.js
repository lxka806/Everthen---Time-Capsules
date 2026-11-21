import defaultTheme from 'tailwindcss/defaultTheme'

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#100F0D',   // primary bg
          soft: '#191713',      // secondary bg
          card: '#1F1C17',
          raised: '#27221B',
        },
        cream: {
          DEFAULT: '#EDE5D7',   // primary text
          soft: '#B0A797',
          muted: '#827B70',
        },
        gold: {
          DEFAULT: '#B89A6A',
          light: '#D5B77E',
          subtle: 'rgba(184,154,106,0.12)',
        },
        success: '#526D5C',
        warning: '#925B4C',
      },
      borderColor: {
        hair: 'rgba(237,229,215,0.09)',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', ...defaultTheme.fontFamily.serif],
        sans: ['Inter', ...defaultTheme.fontFamily.sans],
      },
      letterSpacing: {
        label: '0.28em',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scroll-pulse': {
          '0%, 100%': { opacity: '0.35', transform: 'translateY(0)' },
          '50%': { opacity: '1', transform: 'translateY(6px)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s cubic-bezier(0.22,1,0.36,1) both',
        'scroll-pulse': 'scroll-pulse 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}