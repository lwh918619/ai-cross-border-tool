import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}",
    "./store/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        background: "#F8F6F1",
        foreground: "#1E1A14",
        primary: "#F2754F",
        secondary: "#6FD4B9",
        accent: "#6A8BFF",
        muted: "#8A7F73",
        border: "#EFE6DB"
      },
      borderRadius: {
        xl: "20px"
      },
      boxShadow: {
        card: "0 18px 40px rgba(32, 18, 8, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;


