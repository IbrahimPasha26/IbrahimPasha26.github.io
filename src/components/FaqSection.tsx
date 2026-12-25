"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "@phosphor-icons/react";
import { FAQS } from "@/lib/portfolio-data";
import { BASE_EASE, RevealSection, usePrefersReducedMotion } from "./MotionPrimitives";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section id="faq" className="scroll-mt-24 hud-divider relative py-20 md:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-site grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <RevealSection className="lg:col-span-4">
          <span className="hud-eyebrow mb-4">RUNBOOK // FAQ</span>
          <h2 className="heading-3 text-white">
            Direct answers before{" "}
            <span className="cyber-accent-text">we connect</span>
          </h2>
          <p className="body-6 text-ink-muted mt-4">
            Practical details for recruiters, startup founders, and agencies evaluating a collaboration.
          </p>
        </RevealSection>

        <RevealSection className="lg:col-span-8 flex flex-col gap-3">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className={`hud-card overflow-hidden transition-[border-color,box-shadow] duration-300 ${
                  isOpen
                    ? "border-cyber-cyan/45 shadow-[0_0_28px_-16px_rgba(0,240,255,0.7)]"
                    : "hover:border-cyber-violet/35"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-4 sm:p-5 text-left"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="font-mono text-xs font-semibold text-cyber-cyan shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="title-2 text-white">{faq.question}</span>
                  </div>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25, ease: BASE_EASE }}
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${
                      isOpen
                        ? "border-cyber-cyan/50 bg-cyber-cyan/15 text-cyber-cyan"
                        : "border-white/15 bg-white/[0.04] text-ink-muted"
                    }`}
                    aria-hidden="true"
                  >
                    <Plus size={15} weight="bold" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
                      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -5 }}
                      transition={{ duration: 0.2, ease: BASE_EASE }}
                      className="px-4 sm:px-5 pb-5 pl-12"
                    >
                      <p className="body-6 text-ink-secondary max-w-[64ch]">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </RevealSection>
      </div>
    </section>
  );
}
