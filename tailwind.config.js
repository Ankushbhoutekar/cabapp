/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["'DM Sans'", "system-ui", "sans-serif"],
        display: ["'Syne'", "system-ui", "sans-serif"],
      },
      colors: {
        brand: "#f97316",
      },
      keyframes: {
        fadeUp: { "0%": { opacity: "0", transform: "translateY(16px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
        pulseRing: { "0%": { transform: "scale(0.8)", opacity: "1" }, "100%": { transform: "scale(2.2)", opacity: "0" } },
        shimmer: { "0%": { backgroundPosition: "200% 0" }, "100%": { backgroundPosition: "-200% 0" } },
        carMove: { "0%": { transform: "translateX(-10px)" }, "100%": { transform: "translateX(10px)" } },
      },
      animation: {
        fadeUp: "fadeUp 0.4s ease-out forwards",
        pulseRing: "pulseRing 2s ease-out infinite",
        shimmer: "shimmer 1.8s linear infinite",
        carMove: "carMove 1.5s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};
