"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { List, X } from "@phosphor-icons/react";
import { BASE_EASE, usePrefersReducedMotion } from "./MotionPrimitives";

interface NavbarProps {
  onOpenCommand: () => void;
}

const NAV_ITEMS = [
  { id: "work", label: "Work", href: "#work" },
  { id: "capabilities", label: "Workbench", href: "#capabilities" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "faq", label: "Questions", href: "#faq" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenCommand }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    let rafId = 0;

    const updateActive = () => {
      if (window.scrollY < 160) {
        setActiveId("");
        return;
      }
      const marker = window.innerHeight * 0.35;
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
      <header className="fixed top-0 left-0 right-0 z-50 h-16 border-b border-ink-rule bg-paper/90 backdrop-blur-md">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-full max-w-site items-center justify-between gap-4 px-6"
        >
          <a
            href="#top"
            className="flex items-center gap-2.5 text-[15px] font-medium tracking-[-0.01em] text-ink transition-opacity duration-150 hover:opacity-75"
          >
            <span
              className="h-2 w-2 rounded-full bg-signal shrink-0"
              aria-hidden="true"
            />
            <span>Ibrahim Pasha J</span>
          </a>

          <ul className="hidden md:flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative py-1 text-[14px] transition-colors duration-150 ${
                      isActive
                        ? "text-ink font-medium"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-signal"
                        aria-hidden="true"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommand}
              className="hidden sm:inline-flex items-center gap-2 rounded-md border border-ink-ruleStrong bg-paper-bright px-2.5 h-8 text-[13px] text-ink-muted transition-colors duration-150 hover:text-ink hover:bg-paper-subtle"
              aria-label="Open command menu"
            >
              <span>Search</span>
              <span className="keycap">Ctrl K</span>
            </button>

            <Link href="/resume" className="btn-ink-sm whitespace-nowrap">
              Resume
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex h-8 w-8 items-center justify-center rounded-md border border-ink-ruleStrong bg-paper-bright text-ink"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? (
                <X size={16} weight="regular" aria-hidden="true" />
              ) : (
                <List size={16} weight="regular" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.18, ease: BASE_EASE }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-paper pt-24 px-6 pb-8 md:hidden"
          >
            <ul className="divide-y divide-ink-rule rule-t rule-b">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center justify-between py-4 transition-colors duration-150"
                    >
                      <span
                        className={`font-serif text-[28px] leading-[1.1] ${
                          isActive ? "text-signal" : "text-ink"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="meta-label">0{idx + 1}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-col gap-3">
              <Link
                href="/resume"
                onClick={() => setMenuOpen(false)}
                className="btn-ink w-full"
              >
                Open resume
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenCommand();
                }}
                className="btn-paper w-full"
              >
                Search portfolio
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
