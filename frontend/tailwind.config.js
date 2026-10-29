/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: {
          black: "#0a0a0a",
          panel: "#121212",
          card: "#161616",
          border: "#262626",
        },
        brand: {
          // Fallback aliases so any text-brand-red / bg-brand-red renders in the new palette
          red: "#00d2ff",
          "red-dark": "#0052d4",
          "red-light": "#ff6b35",

          // Electric Blue
          blue: "#00d2ff",
          "blue-dark": "#0052d4",
          "blue-light": "#67e8f9",

          // Sunrise Orange
          orange: "#ff6b35",
          "orange-dark": "#d9480f",
          "orange-light": "#ff8f5a",
        },
      },
      fontFamily: {
        display: ["'Archivo Black'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        script: ["'Caveat'", "cursive"],
        druk: ["Druk", "sans-serif"],
        trailers: ["TTTrailers", "sans-serif"],
        din: ["DINCondensed", "sans-serif"],
      },
      backgroundImage: {
        "red-gradient":
          "linear-gradient(135deg, #0052d4 0%, #00d2ff 35%, #ff6b35 75%, #ffa048 100%)",
        "brand-gradient":
          "linear-gradient(135deg, #0052d4 0%, #00d2ff 35%, #ff6b35 75%, #ffa048 100%)",
        "electric-blue-gradient":
          "linear-gradient(135deg, #0052d4 0%, #00d2ff 100%)",
        "sunrise-orange-gradient":
          "linear-gradient(135deg, #ff6b35 0%, #ffa048 100%)",
      },
    },
  },
  plugins: [],
};
