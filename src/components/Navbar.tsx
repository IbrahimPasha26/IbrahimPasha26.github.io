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
      <header className="fixed top-0 left-0 right-0 z-50 h-14 border-b border-line bg-canvas/90 backdrop-blur-md">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-full max-w-site items-center justify-between gap-4 px-6"
        >
          <a
            href="#top"
            className="flex items-center gap-2.5 text-[15px] font-medium tracking-[-0.01em] text-ink-primary transition-opacity duration-150 hover:opacity-80"
          >
            <span
              className="h-2 w-2 rounded-full bg-status-ok shrink-0"
              aria-hidden="true"
            />
            <span>Ibrahim Pasha J</span>
          </a>

          <ul className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`rounded-md px-3 py-1.5 text-[14px] leading-[20px] transition-colors duration-150 ${
                      isActive
                        ? "bg-raised text-ink-primary"
                        : "text-ink-muted hover:text-ink-primary"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCommand}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 h-8 text-[13px] text-ink-muted transition-colors duration-150 hover:bg-raised hover:text-ink-primary"
              aria-label="Open command menu"
            >
              <span>Search</span>
              <span className="keycap">Ctrl K</span>
            </button>

            <Link href="/resume" className="btn-nav whitespace-nowrap">
              Resume
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex h-8 w-8 items-center justify-center rounded-md border border-line bg-surface text-ink-primary transition-colors duration-150 hover:bg-raised"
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
            className="fixed inset-0 z-40 flex flex-col justify-between bg-canvas pt-20 px-6 pb-8 md:hidden"
          >
            <ul className="divide-y divide-line border-t border-b border-line">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between py-4 text-[16px] transition-colors duration-150 ${
                        isActive ? "text-ink-primary font-medium" : "text-ink-secondary"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="meta">{isActive ? "Current" : ""}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-col gap-3">
              <Link
                href="/resume"
                onClick={() => setMenuOpen(false)}
                className="btn-primary w-full"
              >
                Open resume
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenCommand();
                }}
                className="btn-secondary w-full"
              >
                Open command menu
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
