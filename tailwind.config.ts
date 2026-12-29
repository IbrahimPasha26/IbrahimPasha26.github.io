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
        // Quiet graphite neutral ramp (unslop tokens)
        canvas: "#111112",
        surface: "#161618",
        raised: "#1e1e21",
        hover: "#26262a",
        line: "rgba(237, 237, 237, 0.08)",
        lineStrong: "rgba(237, 237, 237, 0.16)",
        ink: {
          primary: "#ededed",
          secondary: "#a1a1a6",
          muted: "#85858b",
        },
        // Toned semantic colors strictly for meaning
        status: {
          ok: "#4cc38a",
          warn: "#d9a036",
          err: "#e5484d",
        },
      },
      maxWidth: {
        site: "1120px",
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
