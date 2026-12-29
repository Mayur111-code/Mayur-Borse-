/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sora: ["Sora", "sans-serif"],
        grotesk: ["'Space Grotesk'", "sans-serif"],
        serif: ["'Instrument Serif'", "Georgia", "serif"],
      },
      colors: {
        ink: {
          DEFAULT: "#0A0B10",
          950: "#07080C",
          900: "#0D0E15",
          800: "#14161F",
          700: "#1D202B",
          600: "#2A2E3C",
        },
        accent: {
          DEFAULT: "#2E5BFF",
          light: "#6E8DFF",
          dark: "#1E46D6",
          soft: "#EEF3FF",
        },
        mist: "#F6F7F9",
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(10,11,16,0.04), 0 10px 30px -12px rgba(10,11,16,0.12)",
        lift: "0 18px 45px -18px rgba(46,91,255,0.35), 0 6px 16px -8px rgba(10,11,16,0.12)",
        glow: "0 0 0 1px rgba(46,91,255,0.16), 0 18px 50px -18px rgba(46,91,255,0.35)",
        pop: "0 24px 60px -20px rgba(10,11,16,0.35)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "gradient-move": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        blob: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(28px, -36px) scale(1.06)" },
          "66%": { transform: "translate(-22px, 22px) scale(0.95)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.45", transform: "scale(0.82)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "gradient-move": "gradient-move 9s ease infinite",
        blob: "blob 16s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
        "pulse-dot": "pulse-dot 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
}
