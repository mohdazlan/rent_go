/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{tsx,ts,jsx,js}", "./components/**/*.{tsx,ts,jsx,js}"],
  theme: {
    extend: {
      colors: {
        primary: "#4C4EED",
        secondary: "#7A66F2",
        surface: "#FFFFFF",
        background: "#F5F6FA",
        text: {
          base: "#1F2937",
          muted: "#6B7280",
        },
        success: "#2ECC71",
        warning: "#E67E22",
      },
    },
  },
  
  plugins: [],
}

