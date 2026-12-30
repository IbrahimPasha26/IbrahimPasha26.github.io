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
          deep: "#eae9e1",
          DEFAULT: "#f5f4ef",
          surface: "#fbfaf6",
          card: "#ffffff",
          raised: "#eeede6",
          elevated: "#e4e3da",
        },
        txt: {
          primary: "#172c26",
          secondary: "#53635c",
          muted: "#77837c",
        },
        line: {
          DEFAULT: "rgba(23, 44, 38, 0.09)",
          strong: "rgba(23, 44, 38, 0.16)",
          bright: "rgba(23, 44, 38, 0.28)",
        },
        // Evergreen accent with legible, muted status colors.
        accent: {
          DEFAULT: "#14775b",
          soft: "#14775b",
          muted: "rgba(20, 119, 91, 0.12)",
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
