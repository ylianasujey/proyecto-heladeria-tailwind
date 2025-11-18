/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./scripts.js"
  ],
  theme: {
    extend: {
      colors: {
        helado: {
          50: '#fef9f3', 100: '#fef3e7', 200: '#fce4c3', 300: '#fad09f',
          400: '#f7b057', 500: '#f49010', 600: '#dc810e', 700: '#b76b0c',
          800: '#925509', 900: '#774608',
        },
        crema: {
          50: '#fffbf5', 100: '#fff7eb', 200: '#ffeacd', 300: '#ffddaf',
          400: '#ffc473', 500: '#ffab37', 600: '#e69a32', 700: '#bf802a',
          800: '#996622', 900: '#7d531b',
        },
        chocolate: {
          50: '#f8f6f4', 100: '#f0ece8', 200: '#dacfc6', 300: '#c4b2a4',
          400: '#987960', 500: '#6c3f1c', 600: '#613919', 700: '#512f15',
          800: '#412611', 900: '#351f0e',
        },
        fresa: {
          50: '#fff5f7', 100: '#ffebef', 200: '#ffcdd7', 300: '#ffafc0',
          400: '#ff7390', 500: '#ff3760', 600: '#e63156', 700: '#bf2948',
          800: '#99213a', 900: '#7d1b30',
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}