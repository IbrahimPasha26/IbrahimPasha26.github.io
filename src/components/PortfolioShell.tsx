"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, AddressBook } from "@phosphor-icons/react";
import { PROFILE, type ProjectItem } from "@/lib/portfolio-data";
import { downloadVCard } from "@/lib/vcard";
import { Navbar } from "./Navbar";
import { OrderPipelineDemo } from "./OrderPipelineDemo";
import { WorkSection } from "./WorkSection";
import { TaglineReveal } from "./TaglineReveal";
import { CapabilitiesSection } from "./CapabilitiesSection";
import { ExperienceSection } from "./ExperienceSection";
import { FaqSection } from "./FaqSection";
import { ContactSection } from "./ContactSection";
import { CommandPalette } from "./CommandPalette";
import { Footer } from "./Footer";
import { BASE_EASE, usePrefersReducedMotion } from "./MotionPrimitives";

export function PortfolioShell() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [demoTriggerCount, setDemoTriggerCount] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div id="top" className="min-h-screen bg-paper text-ink-secondary">
      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <main id="main-content">
        {/* Swiss Editorial Monograph Hero */}
        <section className="pt-28 sm:pt-36 pb-16 sm:pb-20 px-6">
          <div className="mx-auto max-w-site">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0.96, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: BASE_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end"
            >
              <div className="lg:col-span-8">
                <p className="meta-label mb-5 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                  <span>
                    {PROFILE.role} at {PROFILE.company} · {PROFILE.city}
                  </span>
                </p>

                <h1 className="editorial-display">
                  Backend systems that stay calm under load
                </h1>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-6 pb-1">
                <p className="text-[16px] leading-[26px] text-ink-secondary text-pretty">
                  Java and Spring Boot engineering paired with daily IBM Sterling OMS production operations across US business hours.
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <a href="#contact" className="btn-ink">
                    Get in touch
                    <ArrowRight size={15} weight="regular" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={downloadVCard}
                    className="btn-paper"
                  >
                    <AddressBook size={15} weight="regular" aria-hidden="true" />
                    Save contact
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Monograph Metadata Strip */}
            <div className="mt-14 pt-6 pb-6 rule-t rule-b grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <div className="font-serif text-[32px] leading-[1] text-ink tabular-nums">
                  30%
                </div>
                <div className="text-[13px] text-ink-muted mt-1.5">
                  Fewer unauthorized logins
                </div>
              </div>
              <div>
                <div className="font-serif text-[32px] leading-[1] text-ink tabular-nums">
                  500+
                </div>
                <div className="text-[13px] text-ink-muted mt-1.5">
                  Users planned at KSCST
                </div>
              </div>
              <div>
                <div className="font-serif text-[32px] leading-[1] text-ink tabular-nums">
                  90+
                </div>
                <div className="text-[13px] text-ink-muted mt-1.5">
                  Lighthouse performance score
                </div>
              </div>
              <div>
                <div className="font-serif text-[32px] leading-[1] text-ink tabular-nums">
                  2026
                </div>
                <div className="text-[13px] text-ink-muted mt-1.5">
                  2x Anthropic Claude certified
                </div>
              </div>
            </div>

            {/* Wide Featured Interactive Plate */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0.96, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.08, ease: BASE_EASE }}
              className="mt-12"
            >
              <OrderPipelineDemo externalTriggerCount={demoTriggerCount} />
            </motion.div>
          </div>
        </section>

        <WorkSection
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
        />

        <TaglineReveal />

        {/* Dramatic dark espresso-ink plate contrast band */}
        <CapabilitiesSection />

        <ExperienceSection />

        <FaqSection />

        <ContactSection />
      </main>

      <Footer />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={(project) => setSelectedProject(project)}
        onTriggerDemo={() => setDemoTriggerCount((c) => c + 1)}
      />
    </div>
  );
}
