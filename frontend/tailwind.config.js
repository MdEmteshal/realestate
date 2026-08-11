/** @type {import('tailwindcss').Config} */
// Our project's custom colors and fonts are defined here.
// "brand" = emerald green (main), "gold" = warm accent, "ink" = dark background.
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eefdf4",
          100: "#d6f9e4",
          200: "#b0f1cd",
          300: "#7ce4ae",
          400: "#41cf88",
          500: "#1bb56c",
          600: "#0f9257",
          700: "#0d7548",
          800: "#0e5c3b",
          900: "#0c4b32",
        },
        gold: {
          400: "#f6c445",
          500: "#eab308",
          600: "#ca8a04",
        },
        ink: {
          800: "#0f1c17",
          900: "#0a140f",
        },
      },
      fontFamily: {
        // Sora for headings (architectural feel), Jakarta for body
        display: ["Sora", "system-ui", "sans-serif"],
        sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 10px 30px -12px rgba(12, 75, 50, 0.18)",
      },
    },
  },
  plugins: [],
};
