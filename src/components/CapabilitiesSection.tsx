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
    }, prefersReducedMotion ? 40 : 220);
  };

  return (
    <section
      id="capabilities"
      className="scroll-mt-16 bg-obsidian text-obsidian-ink py-24 sm:py-28 px-6"
    >
      <div className="mx-auto max-w-site">
        <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
              <p className="font-mono text-[12px] leading-[16px] text-obsidian-muted tabular-nums">
                Workbench · Fig. 02
              </p>
            </div>
            <h2 className="font-serif text-[36px] sm:text-[48px] leading-[1.04] font-normal tracking-[-0.02em] text-obsidian-ink text-balance">
              Code patterns from daily backend work
            </h2>
          </div>
          <p className="lg:col-span-4 text-[14px] leading-[22px] text-obsidian-secondary">
            Select a module and run the sample to preview expected output. All snippets are illustrative and contain no internal employer data.
          </p>
        </RevealSection>

        <RevealSection className="rounded-xl border border-obsidian-rule bg-obsidian-surface overflow-hidden">
          {/* Tab bar with Braun signal-orange active underline */}
          <div
            role="tablist"
            aria-label="Backend modules"
            className="flex flex-wrap items-center gap-1 border-b border-obsidian-rule bg-obsidian px-4 sm:px-6"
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
                  className={`relative px-3.5 h-12 text-[13px] transition-colors duration-150 ${
                    isSelected
                      ? "text-obsidian-ink font-medium"
                      : "text-obsidian-muted hover:text-obsidian-ink"
                  }`}
                >
                  {tab.label}
                  {isSelected && (
                    <span
                      className="absolute inset-x-3 bottom-0 h-[2px] bg-signal"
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
            <div className="lg:col-span-5 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-obsidian-rule flex flex-col justify-between gap-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                  animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: BASE_EASE }}
                >
                  <p className="font-mono text-[12px] text-obsidian-muted mb-3">
                    {activeTab.codeLanguage}
                  </p>
                  <h3 className="font-serif text-[28px] leading-[32px] font-normal tracking-[-0.015em] text-obsidian-ink">
                    {activeTab.title}
                  </h3>
                  <p className="text-[14px] leading-[22px] text-obsidian-secondary mt-3">
                    {activeTab.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {activeTab.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded border border-obsidian-rule bg-obsidian-raised px-2.5 py-0.5 font-mono text-[12px] text-obsidian-secondary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <p className="font-mono text-[11px] leading-[16px] text-obsidian-muted">
                Simulated client-side output for illustration
              </p>
            </div>

            <div className="lg:col-span-7 bg-obsidian flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-3 border-b border-obsidian-rule bg-obsidian-surface/60">
                <span className="font-mono text-[12px] text-obsidian-ink truncate">
                  {activeTab.codeTitle}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRun}
                    disabled={runState === "running"}
                    className="inline-flex items-center justify-center gap-1.5 rounded-md bg-signal hover:bg-signal-hover px-3.5 h-8 text-[12px] font-medium text-paper transition-[background-color,transform] duration-150 ease-base active:scale-[0.98] disabled:opacity-50"
                  >
                    <Play size={12} weight="fill" aria-hidden="true" />
                    {runState === "running" ? "Running" : "Run sample"}
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center justify-center gap-1.5 rounded-md border border-obsidian-rule bg-obsidian-raised hover:bg-[#312d28] px-3 h-8 text-[12px] font-medium text-obsidian-ink transition-colors duration-150"
                  >
                    {copiedCode ? (
                      <>
                        <Check size={12} weight="regular" className="text-[#87C9A5]" aria-hidden="true" />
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

              <div className="p-5 sm:p-6 flex-1">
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

              <div className="border-t border-obsidian-rule bg-obsidian-surface/60 px-5 sm:px-6 py-4">
                {runState === "done" ? (
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2 font-mono text-[12px] tabular-nums">
                      <span className="text-[#87C9A5]">{simOutput.status}</span>
                      <span className="text-obsidian-muted">{simOutput.latency} simulated</span>
                    </div>
                    <pre className="overflow-x-auto font-mono text-[12px] leading-[20px] text-obsidian-ink tabular-nums">
                      <code>{simOutput.output}</code>
                    </pre>
                  </div>
                ) : (
                  <p className="font-mono text-[12px] text-obsidian-muted">
                    {runState === "running"
                      ? "Executing sample"
                      : "Press Run sample to preview expected output"}
                  </p>
                )}
              </div>
            </div>
          </div>
        </RevealSection>

        {/* Quiet hairline technical stack index on dark ink */}
        <RevealSection className="mt-14 border-t border-b border-obsidian-rule divide-y divide-obsidian-rule">
          {TOOL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
            >
              <div className="md:col-span-3 font-mono text-[12px] text-obsidian-muted">
                {group.category}
              </div>
              <div className="md:col-span-9 text-[14px] leading-[22px] text-obsidian-ink">
                {group.items.join(" · ")}
              </div>
            </div>
          ))}
        </RevealSection>
      </div>
    </section>
  );
}
