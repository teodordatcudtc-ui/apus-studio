import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        "apus-bg": "#050407",
        "apus-surface": "#111018",
        "apus-surface-soft": "#1b1a24",
        "apus-gold": "#f5c15c",
        "apus-gold-soft": "#f0d49a",
        "apus-rose": "#ff8f9c",
        "apus-ink": "#f7f5f0",
        "apus-muted": "#a7a2b8",
        "apus-outline": "#262433"
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        sans: ["Satoshi", "system-ui", "sans-serif"]
      },
      boxShadow: {
        "glow-gold": "0 0 40px rgba(245, 193, 92, 0.45)",
        "panel-soft": "0 22px 60px rgba(0,0,0,0.65)"
      },
      borderRadius: {
        "3xl": "1.75rem"
      }
    }
  },
  plugins: []
};

export default config;

