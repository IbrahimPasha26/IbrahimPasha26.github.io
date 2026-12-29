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
    <main className="min-h-screen bg-canvas text-ink-secondary px-6 py-16">
      <div className="mx-auto max-w-[680px]">
        <Link href="/" className="btn-sm mb-8">
          <ArrowLeft size={14} weight="regular" aria-hidden="true" />
          Back to portfolio
        </Link>

        <article className="panel p-6 sm:p-8 flex flex-col gap-6">
          <div>
            <h1 className="section-title">Privacy policy</h1>
            <p className="meta mt-2">Updated December 2026</p>
          </div>

          <section className="flex flex-col gap-2">
            <h2 className="card-title">Information you share</h2>
            <p className="body-sm">
              This site does not run advertising trackers or sell visitor data. Details entered in the contact form are used only to respond to your inquiry.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="card-title">Contact form handling</h2>
            <p className="body-sm">
              By default, submitting the form opens an email draft in your own mail application without storing data on any server. If an external relay is added later, submissions go directly to {PROFILE.email}.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="card-title">Questions</h2>
            <p className="body-sm">
              Email{" "}
              <a href={`mailto:${PROFILE.email}`} className="text-ink-primary underline">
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
