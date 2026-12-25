"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Command, Hexagon } from "@phosphor-icons/react";
import { BASE_EASE, usePrefersReducedMotion } from "./MotionPrimitives";

interface NavbarProps {
  onOpenCommand: () => void;
}

const NAV_ITEMS = [
  { id: "work", label: "Systems", href: "#work" },
  { id: "capabilities", label: "Workbench", href: "#capabilities" },
  { id: "experience", label: "Timeline", href: "#experience" },
  { id: "faq", label: "Runbook", href: "#faq" },
  { id: "contact", label: "Uplink", href: "#contact" },
];

export function Navbar({ onOpenCommand }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("work");
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    let rafId = 0;

    const updateActive = () => {
      const marker = window.innerHeight * 0.36;
      let current = sections[0].id;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= marker) {
          current = section.id;
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = sections[sections.length - 1].id;
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        updateActive();
        rafId = 0;
      });
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scroll", onScroll, { capture: true });
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto relative flex items-center gap-2 rounded-2xl border border-cyber-cyan/25 bg-[#060A18]/80 px-3 py-2 backdrop-blur-xl shadow-[0_0_40px_-14px_rgba(0,240,255,0.45),0_1px_0_0_rgba(0,240,255,0.28)_inset]"
        >
          {/* Brand node */}
          <a
            href="#top"
            className="flex items-center gap-2 rounded-xl px-2 py-1 text-ink-primary transition-opacity hover:opacity-90"
            aria-label="Ibrahim Pasha J home"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-cyber-cyan/50 bg-cyber-cyan/10 text-cyber-cyan shadow-[0_0_16px_-4px_rgba(0,240,255,0.8)]">
              <Hexagon size={16} weight="duotone" aria-hidden="true" />
            </span>
            <span className="font-mono text-xs font-semibold tracking-wider hidden sm:inline text-white">
              IBRAHIM<span className="text-cyber-cyan">.DEV</span>
            </span>
          </a>

          <span className="hidden md:block h-4 w-px bg-cyber-cyan/20" aria-hidden="true" />

          {/* Futuristic HUD route pills */}
          <ul className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative z-10 block rounded-xl px-3 py-1.5 font-mono text-xs tracking-wide transition-colors duration-200 ${
                      isActive ? "text-cyber-cyan" : "text-ink-muted hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="hud-nav-pill"
                        transition={{ duration: prefersReducedMotion ? 0.01 : 0.32, ease: BASE_EASE }}
                        className="absolute inset-0 -z-10 rounded-xl border border-cyber-cyan/40 bg-cyber-cyan/10 shadow-[0_0_18px_-8px_rgba(0,240,255,0.9)]"
                        aria-hidden="true"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <span className="hidden md:block h-4 w-px bg-cyber-cyan/20" aria-hidden="true" />

          <button
            type="button"
            onClick={onOpenCommand}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyber-violet/35 bg-cyber-violet/10 px-2.5 py-1.5 font-mono text-xs text-[#DDD6FE] transition-[border-color,background-color,box-shadow] hover:border-cyber-cyan/55 hover:bg-cyber-cyan/10 hover:text-cyber-cyan active:scale-[0.98]"
            aria-label="Open command palette"
            title="Command palette (Ctrl+K)"
          >
            <Command size={13} weight="bold" aria-hidden="true" />
            <span className="hidden sm:inline">K</span>
          </button>

          <Link href="/resume" className="btn-nav whitespace-nowrap">
            RESUME
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden relative inline-flex h-8 w-8 items-center justify-center rounded-lg border border-cyber-cyan/30 bg-cyber-cyan/10 text-cyber-cyan"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -3.5 }}
              transition={{ duration: 0.28, ease: BASE_EASE }}
              className="absolute block h-[1.5px] w-4 bg-cyber-cyan"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 3.5 }}
              transition={{ duration: 0.28, ease: BASE_EASE }}
              className="absolute block h-[1.5px] w-4 bg-cyber-cyan"
            />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.28, ease: BASE_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#04050B]/95 backdrop-blur-2xl pt-24 px-5 pb-10 md:hidden"
          >
            <ul className="flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.li
                    key={item.id}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
                    animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25), ease: BASE_EASE }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between rounded-xl border px-4 py-4 font-mono text-sm tracking-wider uppercase ${
                        isActive
                          ? "border-cyber-cyan/50 bg-cyber-cyan/10 text-cyber-cyan shadow-[0_0_24px_-10px_rgba(0,240,255,0.7)]"
                          : "border-white/10 bg-white/[0.03] text-ink-muted hover:text-white"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs opacity-70">0{idx + 1}</span>
                    </a>
                  </motion.li>
                );
              })}
            </ul>

            <div className="hud-panel p-4 flex flex-col gap-3">
              <Link
                href="/resume"
                onClick={() => setMenuOpen(false)}
                className="btn-primary w-full"
              >
                VIEW RESUME
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenCommand();
                }}
                className="btn-secondary w-full"
              >
                COMMAND PALETTE (CTRL+K)
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
