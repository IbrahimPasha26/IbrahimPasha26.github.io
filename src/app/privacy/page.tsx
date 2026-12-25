import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { PROFILE } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "Privacy notice for the portfolio website of Ibrahim Pasha J.",
};

export default function PrivacyPage() {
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
            <span className="font-mono text-xs text-term-blue">GET /privacy</span>
            <span className="font-mono text-[11px] text-term-subtle">text/plain</span>
          </div>
          <div className="p-6 sm:p-8 flex flex-col gap-6">
          <div>
            <h1 className="heading-3 text-ink-primary">Privacy policy</h1>
            <p className="caption-2 text-ink-subtle font-mono mt-2">
              Updated December 2026
            </p>
          </div>

          <section className="flex flex-col gap-2">
            <h2 className="title-2 text-ink-primary">Information you share</h2>
            <p className="body-6 text-ink-muted">
              This website does not run advertising trackers or sell visitor data. If you use the contact form, your name, email address, topic, and message are used solely to reply to your inquiry.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="title-2 text-ink-primary">Contact form handling</h2>
            <p className="body-6 text-ink-muted">
              By default, submitting the contact form prepares a local email draft in your own mail application without storing any data on a server. If an external email relay is connected later, submissions are delivered directly to {PROFILE.email}.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="title-2 text-ink-primary">Questions</h2>
            <p className="body-6 text-ink-muted">
              For any privacy question, email{" "}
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
