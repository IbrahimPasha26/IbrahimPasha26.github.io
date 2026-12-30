import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { PROFILE } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of use for the portfolio of Ibrahim Pasha J.",
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-base text-txt-secondary px-4 sm:px-6 py-16">
      <div className="mx-auto max-w-[700px]">
        <Link href="/" className="btn-secondary-sm mb-8">
          <ArrowLeft size={14} weight="regular" aria-hidden="true" />
          Back to portfolio
        </Link>

        <article className="bento-card p-6 sm:p-10 flex flex-col gap-7">
          <div className="pb-6 border-b border-line">
            <h1 className="section-heading">Terms of use</h1>
            <p className="meta-mono mt-3">Updated December 2026</p>
          </div>

          <section className="flex flex-col gap-2">
            <h2 className="text-base font-medium text-txt-primary">Portfolio content</h2>
            <p className="text-sm leading-6 text-txt-secondary">
              Project summaries and descriptions are shared for review by recruiters, clients, and collaborators. Enterprise support descriptions exclude confidential employer or client data.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-base font-medium text-txt-primary">Code samples and demos</h2>
            <p className="text-sm leading-6 text-txt-secondary">
              The order trace studio, interactive widgets, and workbench snippets are simplified illustrations meant to show engineering approach and are provided as is without warranty.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-base font-medium text-txt-primary">Contact</h2>
            <p className="text-sm leading-6 text-txt-secondary">
              Direct any questions to{" "}
              <a href={`mailto:${PROFILE.email}`} className="text-txt-primary underline hover:text-accent-soft">
                {PROFILE.email}
              </a>
              .
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
