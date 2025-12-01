/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'pucrs-primary': '#0d1f2d',      // Darker, richer blue-grey
        'pucrs-gold': '#FFD700',         // Brighter, more vibrant gold
        'pucrs-gold-hover': '#FFC700',   // Vivid gold hover
        'pucrs-blue': '#0080FF',         // Brighter, more electric blue
        'pucrs-blue-hover': '#0066CC',   // Vibrant blue hover
        'pucrs-text': '#FFFFFF',         // Pure white for maximum contrast
        'pucrs-text-dark': '#B0B0B0',    // Lighter grey for better visibility
        'pucrs-accent': '#FF6B35',       // Vibrant orange accent
      },
      fontFamily: {
        'montserrat': ['Montserrat', 'sans-serif'],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}
