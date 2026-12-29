import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { PROFILE } from "@/lib/portfolio-data";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy notice for the portfolio of Ibrahim Pasha J.",
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-paper text-ink-secondary px-6 py-16">
      <div className="mx-auto max-w-[700px]">
        <Link href="/" className="btn-paper-sm mb-8">
          <ArrowLeft size={14} weight="regular" aria-hidden="true" />
          Back to portfolio
        </Link>

        <article className="rounded-xl border border-ink-ruleStrong bg-paper-bright p-7 sm:p-10 flex flex-col gap-7">
          <div className="pb-6 rule-b">
            <h1 className="editorial-section">Privacy policy</h1>
            <p className="meta-label mt-3">Updated December 2026</p>
          </div>

          <section className="flex flex-col gap-2">
            <h2 className="text-[16px] font-medium text-ink">Information you share</h2>
            <p className="text-[14px] leading-[23px] text-ink-secondary">
              This site does not run advertising trackers or sell visitor data. Details entered in the contact form are used only to respond to your inquiry.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-[16px] font-medium text-ink">Contact form handling</h2>
            <p className="text-[14px] leading-[23px] text-ink-secondary">
              By default, submitting the form opens an email draft in your own mail application without storing data on any server. If an external relay is added later, submissions go directly to {PROFILE.email}.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-[16px] font-medium text-ink">Questions</h2>
            <p className="text-[14px] leading-[23px] text-ink-secondary">
              Email{" "}
              <a href={`mailto:${PROFILE.email}`} className="text-ink underline hover:text-signal">
                {PROFILE.email}
              </a>{" "}
              with any privacy question.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
