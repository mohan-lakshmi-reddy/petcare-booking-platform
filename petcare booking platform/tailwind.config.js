/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        teal: { 950: "#0F2E2A", 900: "#153F39", 800: "#1B5048", 700: "#1F5C56", 600: "#276F67" },
        coral: { 600: "#E8613F", 500: "#FF7A59" },
        cream: { 50: "#FBF7F0" },
        sage: { 200: "#DCE8DF", 300: "#CFE0D6" },
        ink: { 900: "#212B29" },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
