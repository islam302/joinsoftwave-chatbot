/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'joinsoftwave': {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
          950: '#082f49',
        },
        'dark-blue': '#0f172a',
        'navy': '#1e293b',
        'light-blue': '#38bdf8',
        'chat-grey': '#334155',
        'message-grey': '#475569',
      },
             fontFamily: {
         'arabic': ['Tajawal', 'sans-serif'],
         'english': ['Inter', 'sans-serif'],
       },
      animation: {
        'typing': 'typing 2s steps(40, end)',
        'blink': 'blink 1s infinite',
        'float': 'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        typing: {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
        blink: {
          '0%, 50%': { opacity: '1' },
          '51%, 100%': { opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 5px #38bdf8, 0 0 10px #38bdf8, 0 0 15px #38bdf8' },
          '100%': { boxShadow: '0 0 10px #38bdf8, 0 0 20px #38bdf8, 0 0 30px #38bdf8' },
        },
      },
      backgroundImage: {
        'starry': 'radial-gradient(circle at 50% 50%, rgba(56, 189, 248, 0.1) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(56, 189, 248, 0.05) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(56, 189, 248, 0.05) 0%, transparent 50%)',
      },
    },
  },
  plugins: [],
}
