/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#143247",
        blue: "#318fca",
        aqua: "#78d0f2",
        mist: "#f4faff",
      },
    },
  },
  plugins: [],
};
