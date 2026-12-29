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
        // Ink dark ramp (unslop tokens.md)
        inkbg: {
          deep: "#07080D",
          DEFAULT: "#0B0D14",
          card: "#11141C",
          raised: "#1A1E28",
          elevated: "#222735",
        },
        txt: {
          primary: "#EEF0F5",
          secondary: "#A3A9B8",
          muted: "#7A8296",
        },
        line: {
          DEFAULT: "rgba(238, 240, 245, 0.08)",
          strong: "rgba(238, 240, 245, 0.14)",
          bright: "rgba(238, 240, 245, 0.22)",
        },
        // Single world accent (cobalt telemetry) + semantic states
        cobalt: {
          DEFAULT: "#3B82F6",
          soft: "#60A5FA",
          deep: "#1D4ED8",
        },
        sem: {
          ok: "#4CC38A",
          warn: "#E5A93C",
          err: "#E5484D",
        },
      },
      maxWidth: {
        site: "1240px",
        prose: "640px",
      },
      transitionTimingFunction: {
        base: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
