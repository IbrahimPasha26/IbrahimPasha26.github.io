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
    <section id="faq" className="scroll-mt-16 rule-t bg-paper py-24 sm:py-28 px-6">
      <div className="mx-auto max-w-site grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <RevealSection className="lg:col-span-4">
          <div className="flex items-center gap-2 mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
            <p className="meta-label">Questions</p>
          </div>
          <h2 className="editorial-section">Common details</h2>
          <p className="text-[14px] leading-[22px] text-ink-muted mt-3 max-w-[300px]">
            Availability, time zones, troubleshooting approach, and how to start a project.
          </p>
        </RevealSection>

        <RevealSection className="lg:col-span-8 rule-t rule-b divide-y divide-ink-rule">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left transition-colors duration-150 hover:text-signal"
                >
                  <span className="text-[16px] leading-[24px] font-medium text-ink">
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.18, ease: BASE_EASE }}
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center ${
                      isOpen ? "text-signal" : "text-ink-muted"
                    }`}
                    aria-hidden="true"
                  >
                    <Plus size={16} weight="regular" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: BASE_EASE }}
                      className="pb-5 pr-8"
                    >
                      <p className="text-[14px] leading-[23px] text-ink-secondary max-w-[60ch]">
                        {faq.answer}
                      </p>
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
