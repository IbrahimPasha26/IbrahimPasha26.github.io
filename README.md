# Ibrahim Pasha J — Portfolio Website

Personal engineering portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Phosphor Icons**.

## Features (100% Free & Zero Backend Required)

- **Interactive IBM Sterling OMS Order Lifecycle Simulator** in the hero — click stages, simulate a stuck order incident, trace root cause, and replay resolution.
- **Live Dual-Zone Clock** displaying Bengaluru (IST) and US Eastern (EST) operational time.
- **Command Palette (`Ctrl+K` / `Cmd+K`)** for keyboard-first navigation across sections, case studies, demo trigger, clipboard email copy, and printable resume.
- **Editorial Case Study Drawer** detailing problem, approach, architecture flow, stack, and outcomes for each system.
- **Interactive Technical Craft Inspector** switching between Sterling OMS SQL, Spring Boot API, Spring Security JWT, and Hibernate query optimization patterns with one-click copy.
- **Word-by-Word Scroll Tagline Reveal** respecting `prefers-reduced-motion`.
- **Validated Contact Form** with inline error states and zero-cost `mailto:` draft fallback (ready to wire to free Web3Forms or Formspree).
- **One-Click vCard Download (`.vcf`)** in both the Contact section and Command Palette so recruiters and clients can save your contact straight to their phone or address book.
- **Printable ATS-Friendly Resume Route (`/resume`)** with clean print stylesheet.
- **SEO & AEO Ready** with dynamic Open Graph image (`opengraph-image.tsx`), JSON-LD `Person` & `FAQPage` schemas, `sitemap.xml`, `robots.txt`, custom SVG favicon, and branded 404 page.
- **Legal Pages** at `/privacy` and `/terms`.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Customize Personal Links & Free Contact Form

Open `src/lib/portfolio-data.ts` and update the `PROFILE` object:

- `githubUrl`: Your GitHub profile URL (shown automatically in the footer once filled).
- `linkedinUrl`: Your LinkedIn profile URL (shown automatically in the footer once filled).
- `siteUrl`: Your deployed domain (used for SEO metadata, sitemap, and OG tags).
- `formEndpoint`: Optional free endpoint from [Web3Forms](https://web3forms.com/) or [Formspree](https://formspree.io/) for direct server-side email delivery without leaving the page.

## Free Deployment Options

1. **Vercel (recommended):** Push this folder to GitHub, import into Vercel, and deploy on the Hobby (free) tier.
2. **Cloudflare Pages:** Connect the GitHub repository using the Next.js preset.
