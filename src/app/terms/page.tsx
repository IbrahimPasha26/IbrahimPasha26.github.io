import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { PROFILE } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "Terms of use for the portfolio website of Ibrahim Pasha J.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen text-ink-secondary px-4 sm:px-6 py-16">
      <div className="mx-auto max-w-[720px]">
        <Link
          href="/"
          className="btn-secondary button-sm mb-8"
        >
          <ArrowLeft size={16} weight="bold" aria-hidden="true" />
          Back to portfolio
        </Link>

        <div className="term-panel overflow-hidden">
          <div className="term-header">
            <span className="font-mono text-xs text-term-blue">GET /terms</span>
            <span className="font-mono text-[11px] text-term-subtle">text/plain</span>
          </div>
          <div className="p-6 sm:p-8 flex flex-col gap-6">
          <div>
            <h1 className="heading-3 text-ink-primary">Terms of use</h1>
            <p className="caption-2 text-ink-subtle font-mono mt-2">
              Updated December 2026
            </p>
          </div>

          <section className="flex flex-col gap-2">
            <h2 className="title-2 text-ink-primary">Portfolio content</h2>
            <p className="body-6 text-ink-muted">
              All project descriptions, visual layouts, and illustrative simulations presented on this website are provided for informational review by recruiters, clients, and collaborators. Enterprise support descriptions exclude confidential employer data.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="title-2 text-ink-primary">Code snippets and demos</h2>
            <p className="body-6 text-ink-muted">
              The interactive order lifecycle simulator and code snippets are simplified illustrations meant to convey engineering approach and are provided as is without warranty.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="title-2 text-ink-primary">Contact</h2>
            <p className="body-6 text-ink-muted">
              Direct any questions regarding these terms to{" "}
              <a href={`mailto:${PROFILE.email}`} className="text-ink-primary underline">
                {PROFILE.email}
              </a>
              .
            </p>
          </section>
          </div>
        </div>
      </div>
    </main>
  );
}
