import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist)", "Geist", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "Geist Mono", "ui-monospace", "monospace"],
      },
      colors: {
        // Futuristic Obsidian Space × Electric Cyan × Plasma Violet × Laser Emerald
        space: {
          bg: "#04050B",
          deep: "#020308",
          panel: "rgba(9, 13, 28, 0.72)",
          card: "rgba(12, 18, 38, 0.68)",
          elevated: "rgba(18, 27, 56, 0.78)",
          border: "rgba(0, 240, 255, 0.16)",
          borderSoft: "rgba(148, 163, 255, 0.14)",
          borderBright: "rgba(0, 240, 255, 0.45)",
        },
        cyber: {
          cyan: "#00F0FF",
          sky: "#38BDF8",
          violet: "#8B5CF6",
          magenta: "#D946EF",
          emerald: "#10F5A0",
          amber: "#FFB800",
          crimson: "#FF3B6B",
        },
        term: {
          bg: "#04050B",
          panel: "#090D1C",
          card: "#0D1328",
          elevated: "#131C3A",
          hover: "#1A264D",
          border: "rgba(0, 240, 255, 0.16)",
          borderStrong: "rgba(0, 240, 255, 0.42)",
          ink: "#F4F8FF",
          body: "#CBD5E1",
          muted: "#8B9DC3",
          subtle: "#5D7099",
          green: "#10F5A0",
          blue: "#00F0FF",
          amber: "#FFB800",
          red: "#FF3B6B",
          purple: "#A78BFA",
        },
        ink: {
          primary: "#F4F8FF",
          secondary: "#CBD5E1",
          muted: "#8B9DC3",
          subtle: "#5D7099",
        },
      },
      maxWidth: {
        hero: "740px",
        site: "1220px",
      },
      transitionTimingFunction: {
        base: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        pulseDot: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.45", transform: "scale(0.8)" },
        },
        orbitSpin: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        orbitReverse: {
          "0%": { transform: "rotate(360deg)" },
          "100%": { transform: "rotate(0deg)" },
        },
        scanDown: {
          "0%": { transform: "translateY(-100%)", opacity: "0" },
          "18%": { opacity: "0.7" },
          "82%": { opacity: "0.7" },
          "100%": { transform: "translateY(100vh)", opacity: "0" },
        },
        orbFloatA: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(48px, 32px, 0) scale(1.09)" },
        },
        orbFloatB: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "50%": { transform: "translate3d(-52px, -36px, 0) scale(1.1)" },
        },
        gridDrift: {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "0 64px" },
        },
        wavePulse: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "pulse-dot": "pulseDot 2s ease-in-out infinite",
        "orbit-spin": "orbitSpin 18s linear infinite",
        "orbit-reverse": "orbitReverse 26s linear infinite",
        "scan-down": "scanDown 9s linear infinite",
        "orb-a": "orbFloatA 16s ease-in-out infinite",
        "orb-b": "orbFloatB 20s ease-in-out infinite",
        "grid-drift": "gridDrift 5s linear infinite",
        "wave-pulse": "wavePulse 2.4s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
