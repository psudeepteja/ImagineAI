import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
  paper: {
    DEFAULT: "#FAF9F5",
    raised: "#FFFFFF",
    sunken: "#F1EFE8",
    border: "#E4E0D5",
  },
  ink: {
    950: "#14201C",
    900: "#1C2924",
    800: "#28352F",
    700: "#3B4A43",
    600: "#54655D",
    500: "#71827A",
    400: "#94A39B",
    300: "#B9C4BD",
    200: "#DAE1DB",
    100: "#EDF1EC",
    50: "#F6F8F5",
  },

  signal: {
    DEFAULT: "#2563EB", // Primary Blue
    dim: "#1D4ED8",     // Hover/Pressed
    bright: "#3B82F6",  // Lighter Accent
    soft: "#DBEAFE",    // Light Blue Background
    softer: "#EFF6FF",  // Very Light Blue Background
  },

  clay: {
    DEFAULT: "#C4633F",
    soft: "#F5E4DA",
  },
},
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(20,32,28,0.04), 0 8px 24px -8px rgba(20,32,28,0.10)",
        composer: "0 2px 8px rgba(20,32,28,0.06), 0 12px 32px -12px rgba(20,32,28,0.14)",
        soft: "0 1px 3px rgba(20,32,28,0.06)",
      },
      keyframes: {
        pulseDot: {
          "0%, 80%, 100%": { opacity: "0.25", transform: "scale(0.8)" },
          "40%": { opacity: "1", transform: "scale(1)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        ripple: {
          "0%": { transform: "scale(0.9)", opacity: "0.6" },
          "100%": { transform: "scale(1.9)", opacity: "0" },
        },
      },
      animation: {
        pulseDot: "pulseDot 1.2s ease-in-out infinite",
        fadeUp: "fadeUp 0.3s ease-out",
        ripple: "ripple 2.2s cubic-bezier(0.2,0.6,0.4,1) infinite",
      },
    },
  },
  plugins: [],
};
export default config;
