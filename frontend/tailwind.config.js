/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#111827",
          950: "#0B0F19",
          900: "#111827",
          800: "#1F2937",
          700: "#374151",
          600: "#4B5563",
        },
        gold: {
          DEFAULT: "#D4A017",
          light: "#F5C542",
          dark: "#B0820D",
          50: "#FEFCE8",
          100: "#FEF3C7",
          500: "#D4A017",
          600: "#B8860B",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["Plus Jakarta Sans", "Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "gold-gradient": "linear-gradient(135deg, #B8860B 0%, #D4A017 45%, #F5C542 100%)",
        "gold-subtle": "linear-gradient(135deg, rgba(212,160,23,0.10) 0%, rgba(245,197,66,0.04) 100%)",
      },
      boxShadow: {
        premium: "0 20px 50px -15px rgba(17, 24, 39, 0.12)",
        gold: "0 12px 32px -8px rgba(212, 160, 23, 0.35)",
      },
    },
  },
  plugins: [],
};
