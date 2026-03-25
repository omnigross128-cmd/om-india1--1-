import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        syne: ["var(--font-syne)", "sans-serif"],
        dm: ["var(--font-dm-sans)", "sans-serif"],
      },
      colors: {
        brand: {
          sky: "#29ABE2",
          skyLight: "#5AC3EC",
          skyDark: "#1A8EC0",
          navy: "#0D1B2E",
          navyLight: "#162640",
          steel: "#1E3A5F",
          slate: "#2C4A6E",
          white: "#FFFFFF",
          offWhite: "#F4F7FA",
          gray: "#6B7A8D",
          grayLight: "#E8EDF3",
          dark: "#0A1520",
        },
      },
      animation: {
        "pulse-ring": "pulse-ring 2s infinite",
        "slide-down": "slideDown 0.3s ease-out",
        "count-up": "countUp 2s ease-out",
        "fade-in-up": "fadeInUp 0.6s ease-out",
        "scroll-left": "scrollLeft 30s linear infinite",
      },
      keyframes: {
        "pulse-ring": {
          "0%": { transform: "scale(1)", opacity: "1" },
          "100%": { transform: "scale(2)", opacity: "0" },
        },
        slideDown: {
          from: { opacity: "0", transform: "translateY(-10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        fadeInUp: {
          from: { opacity: "0", transform: "translateY(30px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        scrollLeft: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
