"use client";

import Link from "next/link";
import { ArrowUp } from "@phosphor-icons/react";
import { PROFILE } from "@/lib/portfolio-data";

export function Footer() {
  return (
    <footer className="border-t border-line bg-base px-4 sm:px-6 py-10">
      <div className="mx-auto max-w-site flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-sm">
            <span className="h-2 w-2 rounded-full bg-sem-ok" aria-hidden="true" />
            <span className="font-medium text-txt-primary">{PROFILE.name}</span>
            <span className="text-txt-muted">· {PROFILE.city}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[13px] text-txt-muted">
            <Link href="/resume" className="hover:text-txt-primary transition-colors duration-150">
              Resume
            </Link>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-txt-primary transition-colors duration-150"
            >
              Email
            </a>
            {PROFILE.githubUrl && (
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-txt-primary transition-colors duration-150"
              >
                GitHub
              </a>
            )}
            {PROFILE.linkedinUrl && (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-txt-primary transition-colors duration-150"
              >
                LinkedIn
              </a>
            )}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="btn-secondary-sm"
            >
              <ArrowUp size={14} weight="regular" aria-hidden="true" />
              Top
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-6 border-t border-line meta-mono">
          <p>{new Date().getFullYear()} {PROFILE.name}</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="hover:text-txt-primary transition-colors duration-150">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-txt-primary transition-colors duration-150">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
