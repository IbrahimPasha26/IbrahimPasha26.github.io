import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-canvas flex items-center justify-center px-6 py-20">
      <div className="panel max-w-[460px] w-full p-8">
        <p className="meta mb-3">404</p>
        <h1 className="text-[28px] leading-[34px] font-medium tracking-[-0.02em] text-ink-primary">
          Page not found
        </h1>
        <p className="body-base mt-3">
          The address you requested does not exist or may have moved
        </p>
        <div className="mt-6">
          <Link href="/" className="btn-primary">
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
