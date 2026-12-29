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
        serif: ["var(--font-serif)", "Instrument Serif", "Georgia", "serif"],
        mono: ["var(--font-geist-mono)", "Geist Mono", "ui-monospace", "monospace"],
      },
      colors: {
        // Warm Archival Paper & Ink — Swiss Monograph Palette
        paper: {
          DEFAULT: "#F4F2EC",
          bright: "#FAF9F5",
          subtle: "#EAE6DC",
          dim: "#DFDAD0",
        },
        ink: {
          DEFAULT: "#161412",
          secondary: "#4D4841",
          muted: "#706A61",
          rule: "rgba(22, 20, 18, 0.12)",
          ruleStrong: "rgba(22, 20, 18, 0.24)",
        },
        // Single Braun-inspired signal accent (used sparingly)
        signal: {
          DEFAULT: "#C84317",
          hover: "#A93711",
          ok: "#1A7A4C",
          warn: "#A66A08",
          err: "#B92B2B",
        },
        // Dramatic dark-ink contrast band (Workbench only)
        obsidian: {
          DEFAULT: "#151412",
          surface: "#1D1B18",
          raised: "#26231F",
          rule: "rgba(244, 242, 236, 0.12)",
          ink: "#F4F2EC",
          secondary: "#C4BEB4",
          muted: "#8C857A",
        },
      },
      maxWidth: {
        site: "1180px",
        prose: "620px",
      },
      transitionTimingFunction: {
        base: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
