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
        // Warm editorial paper with deep evergreen ink.
        base: {
          deep: "#e9edf4",
          DEFAULT: "#f6f7fb",
          surface: "#ffffff",
          card: "#ffffff",
          raised: "#edf0f6",
          elevated: "#dfe5ef",
        },
        txt: {
          primary: "#101828",
          secondary: "#4b5870",
          muted: "#77839a",
        },
        line: {
          DEFAULT: "rgba(16, 24, 40, 0.10)",
          strong: "rgba(16, 24, 40, 0.16)",
          bright: "rgba(16, 24, 40, 0.28)",
        },
        // Cobalt signal accent with legible status colors.
        accent: {
          DEFAULT: "#385be8",
          soft: "#2e4ac4",
          muted: "rgba(56, 91, 232, 0.12)",
        },
        sem: {
          ok: "#16805D",
          warn: "#9A6700",
          err: "#BA443D",
        },
      },
      maxWidth: {
        site: "1200px",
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
