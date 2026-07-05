/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./index.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#6C63FF",
        "primary-dark": "#5A52D5",
        secondary: "#FF6584",
        dark: "#0F0F1A",
        "dark-card": "#1A1A2E",
        "dark-border": "#2A2A40",
        "text-muted": "#8888AA",
      },
      fontFamily: {
        sans: ["System"],
      },
    },
  },
  plugins: [],
};
