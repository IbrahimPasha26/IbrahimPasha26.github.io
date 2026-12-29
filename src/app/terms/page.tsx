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
    <main className="min-h-screen bg-canvas text-ink-secondary px-6 py-16">
      <div className="mx-auto max-w-[680px]">
        <Link href="/" className="btn-sm mb-8">
          <ArrowLeft size={14} weight="regular" aria-hidden="true" />
          Back to portfolio
        </Link>

        <article className="panel p-6 sm:p-8 flex flex-col gap-6">
          <div>
            <h1 className="section-title">Terms of use</h1>
            <p className="meta mt-2">Updated December 2026</p>
          </div>

          <section className="flex flex-col gap-2">
            <h2 className="card-title">Portfolio content</h2>
            <p className="body-sm">
              Project summaries and descriptions are shared for review by recruiters, clients, and collaborators. Enterprise support descriptions exclude confidential employer or client data.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="card-title">Code samples and demos</h2>
            <p className="body-sm">
              The order lifecycle inspector and workbench snippets are simplified illustrations meant to show engineering approach and are provided as is without warranty.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="card-title">Contact</h2>
            <p className="body-sm">
              Direct any questions to{" "}
              <a href={`mailto:${PROFILE.email}`} className="text-ink-primary underline">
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
