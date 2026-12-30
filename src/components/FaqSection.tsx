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
    <section id="faq" className="scroll-mt-20 border-t border-line bg-base py-24 sm:py-32 px-4 sm:px-6">
      <div className="mx-auto max-w-site grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <RevealSection className="lg:col-span-4">
          <p className="meta-mono mb-4"><span className="text-accent">04 /</span> Questions</p>
          <h2 className="section-heading">Common details</h2>
          <p className="text-sm leading-6 text-txt-muted mt-3 max-w-[300px]">
            Availability, time zones, troubleshooting approach, and how to start a project.
          </p>
        </RevealSection>

        <RevealSection className="lg:col-span-8 border-t border-b border-line divide-y divide-line">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 min-h-[56px] flex items-center justify-between gap-4 text-left transition-colors duration-150 hover:text-txt-primary"
                >
                  <span className="text-[15px] sm:text-base font-medium text-txt-primary">
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.18, ease: BASE_EASE }}
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center ${
                      isOpen ? "text-accent-soft" : "text-txt-muted"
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
                      <p className="text-sm leading-6 text-txt-secondary max-w-[60ch]">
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
