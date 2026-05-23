/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Georgia", "Times New Roman", "serif"],
        sans: ["Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
        body: ["Inter", "Neue Montreal", "system-ui", "sans-serif"],
      },
      colors: {
        midnight: "#000000",
        onyx: "#212121",
        frost: "#f5f6f5",
        gallery: "#ffffff",
        tangerine: "#d9462b",
        rose: "#e296bb",
      },
    },
  },
  plugins: [],
};
