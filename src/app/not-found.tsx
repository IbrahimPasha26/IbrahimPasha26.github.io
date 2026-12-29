import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-paper flex items-center justify-center px-6 py-20">
      <div className="rounded-xl border border-ink-ruleStrong bg-paper-bright max-w-[460px] w-full p-8 sm:p-10">
        <div className="flex items-center gap-2 mb-4">
          <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
          <p className="meta-label">404</p>
        </div>
        <h1 className="editorial-section text-[36px]">
          Page not found
        </h1>
        <p className="text-[15px] leading-[24px] text-ink-secondary mt-3">
          The address you requested does not exist or may have moved.
        </p>
        <div className="mt-7">
          <Link href="/" className="btn-ink">
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
