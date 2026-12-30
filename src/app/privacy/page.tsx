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
    <main className="min-h-screen bg-base text-txt-secondary px-4 sm:px-6 py-16">
      <div className="mx-auto max-w-[700px]">
        <Link href="/" className="btn-secondary-sm mb-8">
          <ArrowLeft size={14} weight="regular" aria-hidden="true" />
          Back to portfolio
        </Link>

        <article className="bento-card p-6 sm:p-10 flex flex-col gap-7">
          <div className="pb-6 border-b border-line">
            <h1 className="section-heading">Privacy policy</h1>
            <p className="meta-mono mt-3">Updated December 2026</p>
          </div>

          <section className="flex flex-col gap-2">
            <h2 className="text-base font-medium text-txt-primary">Information you share</h2>
            <p className="text-sm leading-6 text-txt-secondary">
              This site does not run advertising trackers or sell visitor data. Details entered in the contact form are used only to respond to your inquiry.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-base font-medium text-txt-primary">Contact form handling</h2>
            <p className="text-sm leading-6 text-txt-secondary">
              By default, submitting the form opens an email draft in your own mail application without storing data on any server. If an external relay is added later, submissions go directly to {PROFILE.email}.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-base font-medium text-txt-primary">Questions</h2>
            <p className="text-sm leading-6 text-txt-secondary">
              Email{" "}
              <a href={`mailto:${PROFILE.email}`} className="text-txt-primary underline hover:text-accent-soft">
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
