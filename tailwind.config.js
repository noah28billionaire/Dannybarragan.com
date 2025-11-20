/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#000000',
          light: '#1a1a1a',
          dark: '#000000',
        },
        secondary: {
          DEFAULT: '#f4c430',
          light: '#f7d55e',
          dark: '#d4a017',
        },
        accent: {
          DEFAULT: '#f4c430',
          light: '#f7d55e',
          dark: '#d4a017',
        },
        neon: {
          yellow: '#f4c430',
          gold: '#f7d55e',
        },
      },
      boxShadow: {
        'subtle': '0 0 20px rgba(244, 196, 48, 0.1)',
        'subtle-lg': '0 0 30px rgba(244, 196, 48, 0.15)',
        'subtle-xl': '0 0 40px rgba(244, 196, 48, 0.2)',
        'glow-subtle': '0 0 15px rgba(244, 196, 48, 0.3), 0 0 30px rgba(244, 196, 48, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
