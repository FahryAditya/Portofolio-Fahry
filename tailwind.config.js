/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        orbitron: ["var(--font-orbitron)", "monospace"],
        syne:     ["var(--font-syne)", "sans-serif"],
        mono:     ["var(--font-mono)", "monospace"],
      },
      colors: {
        brand: {
          black:  "#05050f",
          deep:   "#0a0a1a",
          panel:  "#0d0d22",
          orange: "#FF6B35",
          cyan:   "#00D4FF",
          violet: "#a78bfa",
          green:  "#00ff64",
          muted:  "#6a6a8a",
          white:  "#E8E8F0",
        },
      },
    },
  },
  plugins: [],
};
