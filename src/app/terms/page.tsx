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
    <main className="min-h-screen bg-paper text-ink-secondary px-6 py-16">
      <div className="mx-auto max-w-[700px]">
        <Link href="/" className="btn-paper-sm mb-8">
          <ArrowLeft size={14} weight="regular" aria-hidden="true" />
          Back to portfolio
        </Link>

        <article className="rounded-xl border border-ink-ruleStrong bg-paper-bright p-7 sm:p-10 flex flex-col gap-7">
          <div className="pb-6 rule-b">
            <h1 className="editorial-section">Terms of use</h1>
            <p className="meta-label mt-3">Updated December 2026</p>
          </div>

          <section className="flex flex-col gap-2">
            <h2 className="text-[16px] font-medium text-ink">Portfolio content</h2>
            <p className="text-[14px] leading-[23px] text-ink-secondary">
              Project summaries and descriptions are shared for review by recruiters, clients, and collaborators. Enterprise support descriptions exclude confidential employer or client data.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-[16px] font-medium text-ink">Code samples and demos</h2>
            <p className="text-[14px] leading-[23px] text-ink-secondary">
              The order routing schematic and workbench snippets are simplified illustrations meant to show engineering approach and are provided as is without warranty.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-[16px] font-medium text-ink">Contact</h2>
            <p className="text-[14px] leading-[23px] text-ink-secondary">
              Direct any questions to{" "}
              <a href={`mailto:${PROFILE.email}`} className="text-ink underline hover:text-signal">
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
