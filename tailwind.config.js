

/** @type {import('tailwindcss').Config} */
import tailwindAnimate from "tailwindcss-animate"

module.exports = {
  content: [
    "./components/**/*.{vue,js,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./app.vue",
    "./plugins/**/*.{js,ts}",
    "./nuxt.config.{js,ts}"
  ],
  theme: {
    extend: {
      colors: {
        border: "hsl(var(--border))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
      },
      fontFamily: {
        inter: ['InterVariable', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [tailwindAnimate],
}