/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      boxShadow: {
        card: "0 20px 50px rgba(0, 0, 0, 0.25)"
      }
    }
  },
  plugins: []
};