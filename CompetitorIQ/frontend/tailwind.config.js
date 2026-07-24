/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        base: "#0A0F1E",
        panel: "#111A2E",
        panelLight: "#16213A",
        border: "#233150",
        cyan: {
          DEFAULT: "#22D3EE",
          soft: "#67E8F9",
        },
        violet: {
          DEFAULT: "#818CF8",
          deep: "#6366F1",
        },
        amber: "#FBBF24",
        danger: "#F87171",
        success: "#34D399",
        muted: "#8CA0C6",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "grid-glow": "radial-gradient(circle at 20% 0%, rgba(129,140,248,0.15), transparent 40%), radial-gradient(circle at 80% 0%, rgba(34,211,238,0.12), transparent 40%)",
        "cta-gradient": "linear-gradient(90deg, #22D3EE 0%, #818CF8 100%)",
      },
      boxShadow: {
        glow: "0 0 30px rgba(34,211,238,0.15)",
      },
      keyframes: {
        pulseRing: {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "70%": { transform: "scale(1.6)", opacity: "0" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
        floatUp: {
          "0%": { transform: "translateY(8px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
      animation: {
        pulseRing: "pulseRing 2s cubic-bezier(0.4,0,0.6,1) infinite",
        floatUp: "floatUp 0.5s ease-out forwards",
      },
    },
  },
  plugins: [],
};
