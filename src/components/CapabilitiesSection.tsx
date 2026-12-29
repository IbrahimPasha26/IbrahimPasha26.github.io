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
    <section id="capabilities" className="scroll-mt-20 hairline-t py-20 sm:py-24 px-6">
      <div className="mx-auto max-w-site">
        <RevealSection className="max-w-prose mb-10">
          <p className="meta mb-3">Workbench</p>
          <h2 className="section-title">
            Code patterns from daily backend work
          </h2>
          <p className="body-base mt-3">
            Select a module and run the sample to preview expected output. Snippets are illustrative and contain no internal employer data.
          </p>
        </RevealSection>

        <RevealSection className="panel overflow-hidden">
          {/* Tab bar */}
          <div
            role="tablist"
            aria-label="Backend modules"
            className="flex flex-wrap items-center gap-1 border-b border-line bg-surface px-4 py-2"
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
                  className={`rounded-md px-3 h-8 text-[13px] transition-colors duration-150 ${
                    isSelected
                      ? "bg-raised text-ink-primary font-medium"
                      : "text-ink-muted hover:text-ink-primary"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            id={`panel-${activeTab.id}`}
            role="tabpanel"
            className="grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-5 p-6 border-b lg:border-b-0 lg:border-r border-line flex flex-col justify-between gap-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                  animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.18, ease: BASE_EASE }}
                >
                  <p className="meta mb-2">{activeTab.codeLanguage}</p>
                  <h3 className="text-[20px] leading-[26px] font-medium text-ink-primary">
                    {activeTab.title}
                  </h3>
                  <p className="body-sm text-ink-secondary mt-3">
                    {activeTab.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {activeTab.skills.map((skill) => (
                      <span key={skill} className="tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <p className="text-[12px] leading-[16px] text-ink-muted">
                Simulated client side output for illustration
              </p>
            </div>

            <div className="lg:col-span-7 bg-canvas flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-b border-line bg-surface/60">
                <span className="meta text-ink-primary truncate">
                  {activeTab.codeTitle}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRun}
                    disabled={runState === "running"}
                    className="btn-primary h-7 px-3 rounded-md text-[12px]"
                  >
                    <Play size={12} weight="regular" aria-hidden="true" />
                    {runState === "running" ? "Running" : "Run"}
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="btn-sm h-7 px-2.5 text-[12px]"
                  >
                    {copiedCode ? (
                      <>
                        <Check size={12} weight="regular" className="text-status-ok" aria-hidden="true" />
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

              <div className="p-5 flex-1">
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

              <div className="border-t border-line bg-surface/40 px-5 py-4">
                {runState === "done" ? (
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2 meta">
                      <span className="text-status-ok">{simOutput.status}</span>
                      <span>{simOutput.latency} simulated</span>
                    </div>
                    <pre className="overflow-x-auto font-mono text-[12px] leading-[20px] text-ink-primary tabular-nums">
                      <code>{simOutput.output}</code>
                    </pre>
                  </div>
                ) : (
                  <p className="meta">
                    {runState === "running"
                      ? "Executing sample"
                      : "Press Run to preview sample output"}
                  </p>
                )}
              </div>
            </div>
          </div>
        </RevealSection>

        {/* Quiet hairline skills index — zero icon boxes */}
        <RevealSection className="mt-12 hairline-t hairline-b divide-y divide-line">
          {TOOL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="py-4 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
            >
              <div className="md:col-span-3 text-[13px] font-medium text-ink-primary">
                {group.category}
              </div>
              <div className="md:col-span-9 text-[14px] leading-[22px] text-ink-secondary">
                {group.items.join(" · ")}
              </div>
            </div>
          ))}
        </RevealSection>
      </div>
    </section>
  );
}
