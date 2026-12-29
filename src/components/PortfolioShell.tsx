"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, AddressBook } from "@phosphor-icons/react";
import { PROFILE, type ProjectItem } from "@/lib/portfolio-data";
import { downloadVCard } from "@/lib/vcard";
import { Navbar } from "./Navbar";
import { GlyphHeroCanvas, type PipelineSimState } from "./GlyphHeroCanvas";
import { OrderPipelineDemo } from "./OrderPipelineDemo";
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
  const [simState, setSimState] = useState<PipelineSimState>("healthy");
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
    <div id="top" className="min-h-screen bg-inkbg text-txt-secondary">
      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <main id="main-content">
        {/* Scene Hero + Live Glyph Matrix Sculpture + Rising OMS Console */}
        <section className="relative overflow-x-clip pt-20 sm:pt-24 pb-20 sm:pb-24 px-6 bg-inkbg">
          <div className="mx-auto max-w-site">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-center">
              {/* Calm left editorial column */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0.96, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: BASE_EASE }}
                className="lg:col-span-5 relative z-10 flex flex-col gap-6 pt-6 lg:pt-0"
              >
                <p className="inline-flex items-center gap-2 font-mono text-xs text-txt-muted tabular-nums">
                  <span className="h-1.5 w-1.5 rounded-full bg-sem-ok" aria-hidden="true" />
                  <span>
                    {PROFILE.role} · {PROFILE.company}
                  </span>
                </p>

                <h1 className="hero-title max-w-[540px]">
                  Backend systems that stay calm under load
                </h1>

                <p className="text-base sm:text-lg leading-7 text-txt-secondary max-w-[440px] text-pretty">
                  Java, Spring Boot, and IBM Sterling OMS production operations built across US business hours from Bengaluru.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <MagneticWrap maxOffset={3}>
                    <a href="#contact" className="btn-primary">
                      Get in touch
                      <ArrowRight size={15} weight="regular" aria-hidden="true" />
                    </a>
                  </MagneticWrap>
                  <button
                    type="button"
                    onClick={downloadVCard}
                    className="btn-secondary"
                  >
                    <AddressBook size={15} weight="regular" aria-hidden="true" />
                    Save contact
                  </button>
                </div>
              </motion.div>

              {/* Right living glyph-matrix sculpture made from backend characters */}
              <div className="lg:col-span-7 relative -mx-2 sm:mx-0">
                <GlyphHeroCanvas simState={simState} />
              </div>
            </div>

            {/* Rising OMS Operations Console Window (connects directly with GlyphHeroCanvas!) */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0.96, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: BASE_EASE }}
              className="relative z-10 mt-2 sm:-mt-4"
            >
              <OrderPipelineDemo
                externalTriggerCount={demoTriggerCount}
                simState={simState}
                onSimStateChange={setSimState}
              />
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
