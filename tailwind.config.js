/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    screens: {
      sm: "480px",
      md: "768px",
      lg: "976px",
      xl: "1440px",
    },
    extend: {
      fontFamily: {
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Impact", "sans-serif"],
      },
      colors: {
        house: "#231A2E",
        velvet: "#32253F",
        seam: "#46385A",
        milk: "#FFF1CC",
        bulb: "#F5B83D",
        beam: "#A9C4EB",
        ticket: "#EDE6F2",
        muted: "#A497B3",
      },
      gridTemplateColumns: {
        "genres-main": "13rem 1fr",
      },
    },
  },
  plugins: [],
};
