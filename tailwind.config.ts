import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#10100e",
        cream: "#e9e5d9",
        dust: "#b7b1a3",
        acid: "#deff28",
        rust: "#a9462d",
        moon: "#d7d2c3",
      },
    },
  },
  plugins: [],
} satisfies Config;
