/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FDFBF7",
        blush: "#FFF8F0",
        gold: "#C5A059",
        "gold-bright": "#D4AF37",
        "gold-deep": "#B98A2F",
        "gold-soft": "#E8C877",
        marigold: "#E65100",
        maroon: "#4A0E17",
        "maroon-deep": "#2A050B",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "serif"],
        mantra: ['"Rozha One"', "serif"],
        script: ['"Ephesis"', "cursive"],
        sans: ['"Outfit"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
