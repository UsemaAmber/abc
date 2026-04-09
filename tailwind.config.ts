import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          950: "#020617",
          900: "#081224",
          800: "#111827",
          700: "#1f2937",
        },
      },
      boxShadow: {
        soft: "0 28px 70px rgba(15, 23, 42, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
