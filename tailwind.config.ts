import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#120508",
          900: "#22080E",
          800: "#3B0D18",
        },
        crimson: {
          DEFAULT: "#8E1B2F",
          bright: "#B3243D",
        },
        cream: "#F5EFEA",
        rose: "#CBB9B6",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "ui-serif", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
