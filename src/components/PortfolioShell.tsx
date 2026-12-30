"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, AddressBook } from "@phosphor-icons/react";
import { PROFILE, type ProjectItem } from "@/lib/portfolio-data";
import { downloadVCard } from "@/lib/vcard";
import { Navbar } from "./Navbar";
import { OrderTraceStudio } from "./OrderTraceStudio";
import { WorkSection } from "./WorkSection";
import { TaglineReveal } from "./TaglineReveal";
import { CapabilitiesSection } from "./CapabilitiesSection";
import { ExperienceSection } from "./ExperienceSection";
import { FaqSection } from "./FaqSection";
import { ContactSection } from "./ContactSection";
import { CommandPalette } from "./CommandPalette";
import { Footer } from "./Footer";
import { BASE_EASE, MagneticWrap, usePrefersReducedMotion } from "./MotionPrimitives";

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
    <div id="top" className="min-h-screen bg-base text-txt-secondary">
      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <main id="main-content">
        {/* Precision Linear-caliber Centered Hero + Studio Frame */}
        <section className="relative overflow-x-clip pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 bg-base">
          {/* Whisper-subtle dot-matrix architectural depth fading into #09090B */}
          <div
            className="architect-grid pointer-events-none absolute inset-x-0 top-0 h-[560px]"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-site">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0.96, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: BASE_EASE }}
              className="mx-auto max-w-[760px] flex flex-col items-start sm:items-center sm:text-center gap-5 sm:gap-6"
            >
              {/* Crisp single-line availability eyebrow pill */}
              <div className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-base-card px-3 py-1 font-mono text-[11px] sm:text-xs text-txt-secondary tabular-nums max-w-full">
                <span className="h-1.5 w-1.5 rounded-full bg-sem-ok shrink-0" aria-hidden="true" />
                <span className="sm:hidden truncate">Software Engineer · {PROFILE.company}</span>
                <span className="hidden sm:inline">{PROFILE.role} at {PROFILE.company} · Bengaluru</span>
              </div>

              <h1 className="hero-display">
                Backend systems built to stay calm under load
              </h1>

              <p className="text-[15px] sm:text-lg leading-6 sm:leading-7 text-txt-secondary max-w-[560px] text-pretty">
                Java, Spring Boot, SQL, and daily IBM Sterling OMS production operations across US business hours.
              </p>

              <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
                <MagneticWrap maxOffset={3} className="w-full sm:w-auto">
                  <a href="#contact" className="btn-primary w-full sm:w-auto">
                    Get in touch
                    <ArrowRight size={15} weight="regular" aria-hidden="true" />
                  </a>
                </MagneticWrap>
                <button
                  type="button"
                  onClick={downloadVCard}
                  className="btn-secondary w-full sm:w-auto"
                >
                  <AddressBook size={15} weight="regular" aria-hidden="true" />
                  Save contact
                </button>
              </div>
            </motion.div>

            {/* Hero Centerpiece: Real interactive Order Trace Studio */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0.96, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.08, ease: BASE_EASE }}
              className="mt-10 sm:mt-14"
            >
              <OrderTraceStudio externalTriggerCount={demoTriggerCount} />
            </motion.div>
          </div>
        </section>

        <WorkSection
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
        />

        <TaglineReveal />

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
