/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        coral: {
          DEFAULT: '#FF5A5F',
          50: '#FFF5F5',
          100: '#FFE8E9',
          500: '#FF5A5F',
          600: '#E54B50',
          700: '#CC3C41'
        },
        petrol: {
          DEFAULT: '#004F5D',
          50: '#E6F2F4',
          100: '#CCE5E9',
          500: '#004F5D',
          600: '#003D47',
          700: '#002B32'
        },
        mint: {
          DEFAULT: '#A8E6CF',
          50: '#F0FBF5',
          100: '#E1F7EB',
          300: '#A8E6CF',
          400: '#8DDDB8',
          500: '#72D4A1'
        },
        gray: {
          dark: '#333333',
          light: '#F7F7F7'
        }
      }
    },
  },
  plugins: [],
};
