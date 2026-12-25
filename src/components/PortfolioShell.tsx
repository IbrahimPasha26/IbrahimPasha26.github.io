"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Command, Sparkle, AddressBook } from "@phosphor-icons/react";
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
import { TechMarquee } from "./TechMarquee";
import { TiltCard } from "./TiltCard";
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
    <div id="top" className="relative min-h-screen text-ink-secondary">
      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      <main id="main-content">
        {/* Futuristic Cyber-HUD Hero */}
        <section className="relative pt-28 sm:pt-36 pb-20 md:pb-24 px-4 sm:px-6">
          <div className="mx-auto max-w-site grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            <div className="lg:col-span-6">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0.94, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: BASE_EASE }}
                className="hud-eyebrow mb-6"
              >
                <span
                  className="h-2 w-2 rounded-full bg-cyber-emerald shadow-[0_0_12px_rgba(16,245,160,0.95)] animate-pulse-dot"
                  aria-hidden="true"
                />
                <span>SYSTEM ONLINE · BLR-01 // IST &amp; US_EST</span>
              </motion.div>

              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0.94, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.04, ease: BASE_EASE }}
                className="heading-1 max-w-hero leading-[1.03]"
              >
                <span className="block text-white">Engineering</span>
                <span className="block holo-text">next-gen backend</span>
                <span className="block text-white">reliability</span>
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0.94, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: BASE_EASE }}
                className="body-3 text-ink-muted max-w-[540px] mt-6"
              >
                <span className="text-white font-semibold">{PROFILE.name}</span> — Software Engineer Analyst at{" "}
                <span className="text-cyber-cyan font-medium">Capgemini</span>. Building Java &amp; Spring Boot APIs and orchestrating enterprise IBM Sterling OMS lifecycles under live production load.
              </motion.p>

              {/* Action controls */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0.94, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12, ease: BASE_EASE }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <a href="#contact" className="btn-primary">
                  INITIATE CONTACT
                  <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={downloadVCard}
                  className="btn-secondary"
                >
                  <AddressBook size={16} weight="bold" className="text-cyber-cyan" aria-hidden="true" />
                  SAVE .VCF
                </button>

                <button
                  type="button"
                  onClick={() => setCommandOpen(true)}
                  className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-cyber-cyan transition-colors ml-1"
                >
                  <Command size={14} weight="bold" aria-hidden="true" />
                  CTRL+K
                </button>
              </motion.div>

              {/* Futuristic HUD KPI Strip */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0.94, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16, ease: BASE_EASE }}
                className="mt-9 grid grid-cols-3 gap-3 max-w-[540px]"
              >
                <TiltCard maxTilt={8} glareColor="rgba(0, 240, 255, 0.22)" className="hud-card p-3.5 border-t-2 border-t-cyber-cyan">
                  <div className="font-mono text-2xl font-bold text-cyber-cyan">30%</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mt-1">
                    Fewer auth fails
                  </div>
                </TiltCard>
                <TiltCard maxTilt={8} glareColor="rgba(139, 92, 246, 0.24)" className="hud-card p-3.5 border-t-2 border-t-cyber-violet">
                  <div className="font-mono text-2xl font-bold text-[#C4B5FD]">500+</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mt-1">
                    Users at KSCST
                  </div>
                </TiltCard>
                <TiltCard maxTilt={8} glareColor="rgba(16, 245, 160, 0.22)" className="hud-card p-3.5 border-t-2 border-t-cyber-emerald">
                  <div className="font-mono text-2xl font-bold text-cyber-emerald">90+</div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted mt-1">
                    Lighthouse score
                  </div>
                </TiltCard>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0.94, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: BASE_EASE }}
                className="mt-6 inline-flex items-center gap-2 font-mono text-xs text-[#C4B5FD]"
              >
                <Sparkle size={14} weight="fill" className="text-cyber-magenta" aria-hidden="true" />
                <span>2× Anthropic Claude Certified (2026) · Freelance &amp; Full Time</span>
              </motion.div>
            </div>

            {/* Right: Spinning Orbital OMS Core */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0.94, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: BASE_EASE }}
              className="lg:col-span-6"
            >
              <OrderPipelineDemo externalTriggerCount={demoTriggerCount} />
            </motion.div>
          </div>
        </section>

        <TechMarquee />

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
