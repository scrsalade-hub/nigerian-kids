/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        naija: {
          green: "#008751",
          "green-light": "#00A862",
          "green-dark": "#00663D",
          "green-glow": "#00C96B",
          black: "#050A05",
          "black-light": "#0A140A",
          "black-card": "#0F1F0F",
          "black-elevated": "#152615",
          white: "#FFFFFF",
          "white-muted": "#A3B8A3",
          "white-dim": "#6B806B",
          border: "#1A2E1A",
        },
      },
      fontFamily: {
        display: [
          "Inter",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
      borderRadius: {
        pill: "9999px",
        card: "24px",
        "card-lg": "32px",
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-delayed": "float 6s ease-in-out 2s infinite",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "marquee": "marquee 30s linear infinite",
        "marquee-reverse": "marqueeReverse 30s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-20px)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(0,135,81,0.3)" },
          "50%": { boxShadow: "0 0 40px rgba(0,135,81,0.6)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        marqueeReverse: {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
      },
    },
  },
  plugins: [],
};
