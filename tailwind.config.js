/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class", // IMPORTANT
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        darkBg: "#0b1220",
        darkCard: "#111827",
        darkText: "#e5e7eb",
        darkMuted: "#9ca3af",
      },
    },
  },
  plugins: [],
};
