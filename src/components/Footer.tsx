"use client";

import Link from "next/link";
import { ArrowUp } from "@phosphor-icons/react";
import { PROFILE } from "@/lib/portfolio-data";

export function Footer() {
  return (
    <footer className="hairline-t bg-canvas px-6 py-10">
      <div className="mx-auto max-w-site flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-[14px]">
            <span className="h-2 w-2 rounded-full bg-status-ok" aria-hidden="true" />
            <span className="font-medium text-ink-primary">{PROFILE.name}</span>
            <span className="text-ink-muted">· {PROFILE.city}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[13px] text-ink-muted">
            <Link href="/resume" className="hover:text-ink-primary transition-colors duration-150">
              Resume
            </Link>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-ink-primary transition-colors duration-150"
            >
              Email
            </a>
            {PROFILE.githubUrl && (
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-ink-primary transition-colors duration-150"
              >
                GitHub
              </a>
            )}
            {PROFILE.linkedinUrl && (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-ink-primary transition-colors duration-150"
              >
                LinkedIn
              </a>
            )}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="btn-sm"
            >
              <ArrowUp size={14} weight="regular" aria-hidden="true" />
              Top
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-6 hairline-t meta">
          <p>{new Date().getFullYear()} {PROFILE.name}</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-ink-primary transition-colors duration-150">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-ink-primary transition-colors duration-150">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
