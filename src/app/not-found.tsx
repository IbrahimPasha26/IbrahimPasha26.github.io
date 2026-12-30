import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-base flex items-center justify-center px-4 sm:px-6 py-20">
      <div className="bento-card max-w-[460px] w-full p-8 sm:p-10">
        <div className="flex items-center gap-2 mb-4">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" aria-hidden="true" />
          <p className="meta-mono">404</p>
        </div>
        <h1 className="section-heading text-3xl">
          Page not found
        </h1>
        <p className="text-sm leading-6 text-txt-secondary mt-3">
          The address you requested does not exist or may have moved.
        </p>
        <div className="mt-7">
          <Link href="/" className="btn-primary">
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
