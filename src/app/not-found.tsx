import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="term-panel max-w-[540px] w-full overflow-hidden">
        <div className="term-header">
          <span className="font-mono text-xs text-term-red font-semibold">
            HTTP 404 NOT_FOUND
          </span>
          <span className="font-mono text-[11px] text-term-subtle">router</span>
        </div>
        <div className="p-6">
          <pre className="term-subpanel p-4 font-mono text-xs leading-6 text-term-body overflow-x-auto">
            <code>
              {`{\n  "status": 404,\n  "error": "ROUTE_NOT_FOUND",\n  "message": "Endpoint does not exist on this service."\n}`}
            </code>
          </pre>
          <div className="mt-5">
            <Link href="/" className="btn-primary text-xs">
              <span aria-hidden="true">&lt;-</span>
              GET /
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
