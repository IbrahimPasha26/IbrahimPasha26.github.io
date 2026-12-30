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
        // Matte Obsidian Carbon (Linear / Vercel / Raycast precision ramp)
        base: {
          deep: "#060608",
          DEFAULT: "#09090B",
          surface: "#0E0E11",
          card: "#121216",
          raised: "#19191E",
          elevated: "#212128",
        },
        txt: {
          primary: "#FAFAFA",
          secondary: "#A1A1AA",
          muted: "#787882",
        },
        line: {
          DEFAULT: "rgba(255, 255, 255, 0.08)",
          strong: "rgba(255, 255, 255, 0.14)",
          bright: "rgba(255, 255, 255, 0.24)",
        },
        // Single precision accent (electric sapphire) + crisp semantic tones
        accent: {
          DEFAULT: "#3B82F6",
          soft: "#60A5FA",
          muted: "rgba(59, 130, 246, 0.14)",
        },
        sem: {
          ok: "#34D399",
          warn: "#FBBF24",
          err: "#F87171",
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
