"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Play } from "@phosphor-icons/react";
import { CAPABILITY_TABS, TOOL_GROUPS } from "@/lib/portfolio-data";
import { BASE_EASE, RevealSection, usePrefersReducedMotion } from "./MotionPrimitives";
import { SyntaxCode } from "./SyntaxCode";

const SIMULATED_OUTPUTS: Record<string, { status: string; latency: string; output: string }> = {
  oms: {
    status: "2 rows returned (sample)",
    latency: "18ms",
    output: `ORDER_NO    STATUS  HOLD  NEXT_ACTION
ORD_48291   3200    Y     Replay SAP confirmation
ORD_48294   1500    Y     Verify inventory feed`,
  },
  backend: {
    status: "200 OK · application/json",
    latency: "12ms",
    output: `{
  "traineeId": "TRN-204",
  "module": "Vocational Foundations",
  "completionPct": 92.5,
  "certificateReady": true
}`,
  },
  security: {
    status: "Access check verified",
    latency: "9ms",
    output: `GET /api/tenders/active  [no token]     401 Unauthorized
GET /api/tenders/active  [ROLE_BIDDER]  200 OK`,
  },
  data: {
    status: "1 query executed",
    latency: "14ms",
    output: `Before (N+1)     41 SQL queries   186ms
After (FETCH)     1 SQL query      14ms`,
  },
};

export function CapabilitiesSection() {
  const [activeId, setActiveId] = useState<string>(CAPABILITY_TABS[0].id);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [runState, setRunState] = useState<"idle" | "running" | "done">("idle");
  const prefersReducedMotion = usePrefersReducedMotion();

  const activeTab =
    CAPABILITY_TABS.find((tab) => tab.id === activeId) ?? CAPABILITY_TABS[0];
  const simOutput = SIMULATED_OUTPUTS[activeTab.id] ?? SIMULATED_OUTPUTS.oms;

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeTab.codeSnippet);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  };

  const handleRun = () => {
    setRunState("running");
    window.setTimeout(() => {
      setRunState("done");
    }, prefersReducedMotion ? 40 : 380);
  };

  return (
    <section
      id="capabilities"
      className="scroll-mt-20 border-t border-line bg-base py-24 sm:py-32 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-site">
        <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7">
            <p className="meta-mono mb-4"><span className="text-accent">02 /</span> Workbench</p>
            <h2 className="section-heading">
              Code patterns from daily backend work
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm leading-6 text-txt-secondary">
            Pick a module and run the sample to preview expected output. All snippets are illustrative and contain no internal employer data.
          </p>
        </RevealSection>

        <RevealSection className="studio-frame">
          <div className="studio-top-sheen" aria-hidden="true" />

          {/* Clean single-line scrollable tab bar (never awkwardly wraps on mobile) */}
          <div
            role="tablist"
            aria-label="Backend modules"
            className="flex items-center gap-1 overflow-x-auto no-scrollbar border-b border-line bg-base-deep px-3 sm:px-5"
          >
            {CAPABILITY_TABS.map((tab) => {
              const isSelected = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => {
                    setActiveId(tab.id);
                    setCopiedCode(false);
                    setRunState("idle");
                  }}
                  className={`relative shrink-0 whitespace-nowrap px-3.5 h-12 text-xs sm:text-[13px] transition-colors duration-150 ${
                    isSelected
                      ? "text-txt-primary font-medium"
                      : "text-txt-muted hover:text-txt-primary"
                  }`}
                >
                  {tab.label}
                  {isSelected && (
                    <motion.span
                      layoutId="workbench-tab-underline"
                      transition={{ duration: prefersReducedMotion ? 0.01 : 0.26, ease: BASE_EASE }}
                      className="absolute inset-x-3 bottom-0 h-[2px] bg-accent-soft"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div
            id={`panel-${activeTab.id}`}
            role="tabpanel"
            className="grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-5 p-5 sm:p-8 border-b lg:border-b-0 lg:border-r border-line flex flex-col justify-between gap-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                  animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: BASE_EASE }}
                >
                  <p className="meta-mono mb-2.5">{activeTab.codeLanguage}</p>
                  <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-txt-primary">
                    {activeTab.title}
                  </h3>
                  <p className="text-sm leading-6 text-txt-secondary mt-2.5">
                    {activeTab.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {activeTab.skills.map((skill) => (
                      <span key={skill} className="tag-base">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <p className="meta-mono text-[11px]">
                Simulated client-side output for illustration
              </p>
            </div>

            <div className="lg:col-span-7 bg-base-deep flex flex-col min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-2.5 px-4 sm:px-6 py-3 border-b border-line bg-base-card/60">
                <span className="font-mono text-xs text-txt-primary truncate">
                  {activeTab.codeTitle}
                </span>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleRun}
                    disabled={runState === "running"}
                    className="btn-primary-sm relative overflow-hidden min-w-[104px]"
                  >
                    {runState === "running" && (
                      <motion.span
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: prefersReducedMotion ? 0.01 : 0.36, ease: BASE_EASE }}
                        style={{ transformOrigin: "left center" }}
                        className="absolute inset-0 bg-accent-soft/35"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10 inline-flex items-center gap-1.5">
                      {runState === "done" ? (
                        <>
                          <Check size={12} weight="regular" className="text-sem-ok" aria-hidden="true" />
                          Run again
                        </>
                      ) : runState === "running" ? (
                        <>Running</>
                      ) : (
                        <>
                          <Play size={12} weight="fill" aria-hidden="true" />
                          Run sample
                        </>
                      )}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="btn-secondary-sm"
                  >
                    {copiedCode ? (
                      <>
                        <Check size={12} weight="regular" className="text-sem-ok" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy size={12} weight="regular" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="p-4 sm:p-6 flex-1 min-w-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16, ease: BASE_EASE }}
                  >
                    <SyntaxCode code={activeTab.codeSnippet} />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="border-t border-line bg-base-card/60 px-4 sm:px-6 py-4 min-h-[104px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  {runState === "running" ? (
                    <motion.div
                      key="skeleton"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: prefersReducedMotion ? 0.01 : 0.14, ease: BASE_EASE }}
                      aria-label="Executing sample"
                      className="flex flex-col gap-2.5"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="h-3 w-40 rounded bg-txt-primary/10" />
                        <div className="h-3 w-16 rounded bg-txt-primary/10" />
                      </div>
                      <div className="h-3 w-full max-w-[340px] rounded bg-txt-primary/10" />
                      <div className="h-3 w-full max-w-[280px] rounded bg-txt-primary/10" />
                      <div className="h-3 w-full max-w-[240px] rounded bg-txt-primary/10" />
                    </motion.div>
                  ) : runState === "done" ? (
                    <motion.div
                      key={`done-${activeTab.id}`}
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: prefersReducedMotion ? 0.01 : 0.2, ease: BASE_EASE }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2 font-mono text-xs tabular-nums">
                        <span className="text-sem-ok">{simOutput.status}</span>
                        <span className="text-txt-muted">{simOutput.latency} simulated</span>
                      </div>
                      <pre className="overflow-x-auto font-mono text-xs leading-5 text-txt-primary tabular-nums">
                        <code>{simOutput.output}</code>
                      </pre>
                    </motion.div>
                  ) : (
                    <motion.p
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.12, ease: BASE_EASE }}
                      className="meta-mono"
                    >
                      Press Run sample to preview expected output
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </RevealSection>

        <RevealSection className="mt-10 sm:mt-12 border-t border-b border-line divide-y divide-line">
          {TOOL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="py-4 grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-6 items-baseline"
            >
              <div className="md:col-span-3 meta-mono">
                {group.category}
              </div>
              <div className="md:col-span-9 text-sm leading-6 text-txt-primary">
                {group.items.join(" · ")}
              </div>
            </div>
          ))}
        </RevealSection>
      </div>
    </section>
  );
}
