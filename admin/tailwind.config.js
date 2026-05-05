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
      borderRadius: {
        pill: "9999px",
        card: "24px",
        "card-lg": "32px",
      },
    },
  },
  plugins: [],
};
