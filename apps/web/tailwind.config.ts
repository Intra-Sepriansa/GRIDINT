import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0e1116",
        graphite: "#1b2028",
        sand: "#f5f0e6",
        brass: "#d9a441",
        moss: "#3b5f4b",
        haze: "#d7e0d5",
        border: "#2b323d",
        canvas: "#141820",
        panel: "#161b24",
        panelAlt: "#1b212c",
        accent: "#ffb347",
        accentDark: "#cc7a1f",
      },
      fontFamily: {
        display: ["Space Grotesk", "sans-serif"],
        sans: ["Work Sans", "sans-serif"],
      },
      boxShadow: {
        soft: "0 12px 30px rgba(0, 0, 0, 0.35)",
        ring: "0 0 0 1px rgba(255, 255, 255, 0.08)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.9" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "grid-pan": {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "120px 120px" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out",
        "fade-up-delayed": "fade-up 0.8s ease-out 0.1s both",
        "pulse-soft": "pulse-soft 2.6s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "grid-pan": "grid-pan 18s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
