/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          cream: "#FDFBF7",
          creamWarm: "#F7F1E5",
          red: "#C4161C",
          redDark: "#9E1116",
          saffron: "#F59E0B",
          mustard: "#E5A93B",
          charcoal: "#1F1A18",
          muted: "#5E544F",
          border: "#EAE0D0",
          veg: "#15803D",
        },
        // Keep royal tokens for subpage compatibility
        royal: {
          gold: "#B99470",
          goldLight: "#D4B999",
          goldDark: "#8C6A48",
          goldHover: "#A8835E",
          plum: "#883563",
          plumDark: "#5C1E40",
          plumLight: "#9E4A78",
          maroon: "#6B1D2F",
          dark: "#141110",
          charcoal: "#1F1A18",
          sand: "#F5F0E8",
          cream: "#FAF8F5",
          border: "#E8DFD3",
          muted: "#766C66",
          spice: "#D96A27",
          mint: "#1E7246",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Bricolage Grotesque", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-display)", "Bricolage Grotesque", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Manrope", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
