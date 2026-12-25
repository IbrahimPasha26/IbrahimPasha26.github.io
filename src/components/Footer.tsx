"use client";

import Link from "next/link";
import { ArrowUp, Hexagon } from "@phosphor-icons/react";
import { PROFILE } from "@/lib/portfolio-data";

export function Footer() {
  return (
    <footer className="hud-divider bg-[#03040A]/85 backdrop-blur-xl px-4 sm:px-6 py-12">
      <div className="mx-auto max-w-site flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-cyber-cyan/45 bg-cyber-cyan/10 text-cyber-cyan shadow-[0_0_20px_-8px_rgba(0,240,255,0.8)]">
              <Hexagon size={18} weight="duotone" aria-hidden="true" />
            </span>
            <div>
              <div className="font-mono text-sm font-semibold text-white">{PROFILE.name}</div>
              <div className="font-mono text-[11px] text-ink-muted">
                {PROFILE.role} @ {PROFILE.company} · {PROFILE.city}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
            <Link href="/resume" className="text-ink-muted hover:text-cyber-cyan transition-colors">
              RESUME
            </Link>
            <a href={`mailto:${PROFILE.email}`} className="text-ink-muted hover:text-cyber-cyan transition-colors">
              EMAIL
            </a>
            {PROFILE.githubUrl && (
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="text-ink-muted hover:text-cyber-cyan transition-colors"
              >
                GITHUB
              </a>
            )}
            {PROFILE.linkedinUrl && (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="text-ink-muted hover:text-cyber-cyan transition-colors"
              >
                LINKEDIN
              </a>
            )}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="btn-secondary text-xs py-1.5 px-3"
            >
              <ArrowUp size={13} weight="bold" aria-hidden="true" />
              TOP
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-6 border-t border-white/[0.08] font-mono text-[11px] text-ink-subtle">
          <p>© {new Date().getFullYear()} {PROFILE.name} · BLR-01</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-cyber-cyan transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-cyber-cyan transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
