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
    <div id="top" className="min-h-screen bg-canvas text-ink-secondary">
      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <main id="main-content">
        {/* Asymmetric editorial hero — calm space on left, working OMS inspector on right */}
        <section className="pt-28 sm:pt-32 pb-20 sm:pb-24 px-6">
          <div className="mx-auto max-w-site grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0.96, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: BASE_EASE }}
              className="lg:col-span-6"
            >
              <p className="meta mb-5">
                {PROFILE.role} at {PROFILE.company} · Bengaluru
              </p>

              <h1 className="display-hero max-w-[14ch]">
                Backend systems that stay calm under load
              </h1>

              <p className="body-lg max-w-[34rem] mt-6">
                I build Java and Spring Boot APIs and support IBM Sterling OMS order lifecycles during US business hours, keeping inventory feeds and cross system integrations reliable.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#contact" className="btn-primary">
                  Get in touch
                  <ArrowRight size={16} weight="regular" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={downloadVCard}
                  className="btn-secondary"
                >
                  <AddressBook size={16} weight="regular" aria-hidden="true" />
                  Save contact
                </button>
              </div>

              <div className="mt-10 pt-6 hairline-t grid grid-cols-3 gap-6 max-w-[440px]">
                <div>
                  <div className="text-[28px] leading-[1] font-medium text-ink-primary tabular-nums">
                    30%
                  </div>
                  <div className="text-[12px] leading-[16px] text-ink-muted mt-2">
                    Fewer unauthorized logins
                  </div>
                </div>
                <div>
                  <div className="text-[28px] leading-[1] font-medium text-ink-primary tabular-nums">
                    500+
                  </div>
                  <div className="text-[12px] leading-[16px] text-ink-muted mt-2">
                    Users planned at KSCST
                  </div>
                </div>
                <div>
                  <div className="text-[28px] leading-[1] font-medium text-ink-primary tabular-nums">
                    90+
                  </div>
                  <div className="text-[12px] leading-[16px] text-ink-muted mt-2">
                    Lighthouse score
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0.96, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06, ease: BASE_EASE }}
              className="lg:col-span-6"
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
