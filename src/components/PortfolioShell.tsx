"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, AddressBook } from "@phosphor-icons/react";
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
        {/* Editorial introduction with a live systems case study */}
        <section className="relative overflow-x-clip pt-28 sm:pt-36 pb-16 sm:pb-24 px-4 sm:px-6 bg-[#111a30] text-[#f4f6fb]">
          {/* A quiet technical grid sits behind the main statement. */}
          <div
            className="architect-grid pointer-events-none absolute inset-x-0 top-0 h-[560px]"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-site">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0.96, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, ease: BASE_EASE }}
                className="lg:col-span-8 flex flex-col items-start gap-5 sm:gap-6"
              >
                <div className="inline-flex items-center gap-2.5 font-mono text-[11px] sm:text-xs text-white/70 tabular-nums">
                  <span className="h-2 w-2 rounded-full bg-[#a9bcff]" aria-hidden="true" />
                  {PROFILE.role} / {PROFILE.company} / Bengaluru
                </div>
                <h1 className="hero-display max-w-[850px] text-[#f4f6fb]">
                  <span className="block">Orders don&apos;t</span>
                  <span className="block italic text-[#a9bcff]">move themselves.</span>
                </h1>
                <p className="text-base sm:text-lg leading-7 sm:leading-8 text-white/75 max-w-[600px] text-pretty">
                  I&apos;m Ibrahim, a backend engineer working where Java, enterprise commerce, and production systems meet. I trace the fault, align the teams, and get the order moving again.
                </p>
                <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
                  <MagneticWrap maxOffset={3} className="w-full sm:w-auto">
                    <a href="#contact" className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#a9bcff] px-5 text-sm font-semibold text-[#111a30] shadow-[0_8px_20px_rgba(0,0,0,0.16)] transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:w-auto">Let&apos;s talk <ArrowRight size={15} weight="regular" aria-hidden="true" /></a>
                  </MagneticWrap>
                  <button type="button" onClick={downloadVCard} className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/[0.06] px-5 text-sm font-medium text-white transition-colors hover:bg-white/10 sm:w-auto">
                    <AddressBook size={15} weight="regular" aria-hidden="true" /> Save contact
                  </button>
                </div>
                <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-3 border-t border-white/15 pt-4 w-full max-w-[630px]">
                  {[["01", "Production support"], ["02", "Order management"], ["03", "Backend engineering"]].map(([number, label]) => (
                    <div key={number} className="flex items-center gap-2.5">
                      <span className="font-mono text-[11px] text-[#a9bcff]">{number}</span>
                      <span className="text-xs sm:text-sm text-white/75">{label}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
              <motion.aside
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14, rotate: 1.5 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease: BASE_EASE }}
                className="lg:col-span-4 relative overflow-hidden rounded-[1.75rem] bg-[#1c2a46] text-[#f4f6fb] p-6 sm:p-8 min-h-[330px] shadow-[0_24px_60px_rgba(0,0,0,0.18)]"
                aria-label="Order management systems overview"
              >
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full border border-white/10" aria-hidden="true" />
                <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full border border-white/10" aria-hidden="true" />
                <div className="relative flex h-full flex-col justify-between gap-10">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-white/60"><span>Order flow / 01</span><span>Live system</span></div>
                  <div className="relative flex flex-col gap-3.5 pl-5 before:absolute before:bottom-5 before:left-[7px] before:top-5 before:w-px before:bg-white/20">
                    {["Storefront", "IBM Sterling OMS", "SAP + fulfillment"].map((node, index) => (
                      <div key={node} className="relative flex items-center gap-3">
                        <span className={`absolute -left-5 h-3.5 w-3.5 rounded-full border-2 ${index === 1 ? "border-[#a9bcff] bg-[#a9bcff] shadow-[0_0_16px_rgba(169,188,255,0.6)]" : "border-white/50 bg-[#111a30]"}`} aria-hidden="true" />
                        <span className={`text-sm ${index === 1 ? "font-medium text-white" : "text-white/65"}`}>{node}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-end justify-between border-t border-white/15 pt-4">
                    <div><p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/50">Focus</p><p className="mt-1 text-sm">Reliability in motion</p></div>
                    <ArrowUpRight size={40} weight="light" className="text-[#a9bcff]" aria-hidden="true" />
                  </div>
                </div>
              </motion.aside>
            </div>
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0.96, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.56, delay: 0.18, ease: BASE_EASE }}
              className="mt-16 sm:mt-24"
            >
                <div className="mb-4 flex items-end justify-between gap-4">
                <div><p className="mb-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/50">A closer look</p><h2 className="text-lg sm:text-xl font-medium tracking-tight text-white">Inside an order lifecycle</h2></div>
                <a href="#work" className="hidden sm:inline-flex items-center gap-1.5 text-sm text-[#a9bcff] hover:underline">Explore selected work <ArrowRight size={14} aria-hidden="true" /></a>
              </div>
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
