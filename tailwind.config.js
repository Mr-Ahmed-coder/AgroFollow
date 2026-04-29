/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eefbf2",
          100: "#d5f4df",
          500: "#2f8f57",
          600: "#257446",
          700: "#1d5b37",
          900: "#123522",
        },
        soil: "#8a5a44",
        sun: "#f0b94a",
      },
      boxShadow: {
        soft: "0 20px 60px rgba(18, 53, 34, 0.12)",
      },
      backgroundImage: {
        hero: "radial-gradient(circle at top left, rgba(240,185,74,0.28), transparent 34%), radial-gradient(circle at bottom right, rgba(47,143,87,0.22), transparent 36%), linear-gradient(135deg, #f7f4eb 0%, #ffffff 48%, #eefbf2 100%)",
      },
    },
  },
  plugins: [],
};
