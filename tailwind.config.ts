import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#ecf5ff",
          100: "#d7e7ff",
          200: "#b4d1ff",
          300: "#86b2ff",
          400: "#5f8eff",
          500: "#3c6cff",
          600: "#2c52db",
          700: "#2340ac",
          800: "#1f3889",
          900: "#1d316f"
        }
      }
    }
  },
  plugins: []
};

export default config;
