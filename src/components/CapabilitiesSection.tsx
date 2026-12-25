"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  Play,
  Code,
  Cpu,
  Database,
  PlugsConnected,
  Layout,
  CircleNotch,
} from "@phosphor-icons/react";
import { CAPABILITY_TABS, TOOL_GROUPS } from "@/lib/portfolio-data";
import { BASE_EASE, RevealSection, usePrefersReducedMotion } from "./MotionPrimitives";
import { SyntaxCode } from "./SyntaxCode";
import { TiltCard } from "./TiltCard";

const ICONS = [Code, Cpu, PlugsConnected, Database, Layout];
const TONES = [
  "text-cyber-cyan border-cyber-cyan/35 bg-cyber-cyan/10",
  "text-[#C4B5FD] border-cyber-violet/40 bg-cyber-violet/15",
  "text-cyber-magenta border-cyber-magenta/35 bg-cyber-magenta/10",
  "text-cyber-emerald border-cyber-emerald/35 bg-cyber-emerald/10",
  "text-cyber-amber border-cyber-amber/35 bg-cyber-amber/10",
];

const SIMULATED_OUTPUTS: Record<string, { status: string; latency: string; output: string }> = {
  oms: {
    status: "QUERY OK · 2 rows (sample)",
    latency: "18ms",
    output: `ORDER_NO      | STATUS | HOLD | ACTION
--------------+--------+------+-------------------------
ORD_48291     | 3200   | Y    | Replay SAP confirmation
ORD_48294     | 1500   | Y    | Verify inventory feed`,
  },
  backend: {
    status: "HTTP 200 OK · JSON",
    latency: "12ms",
    output: `{
  "traineeId": "TRN-204",
  "module": "Vocational Foundations",
  "completionPct": 92.5,
  "certificateReady": true
}`,
  },
  security: {
    status: "HTTP 401 -> 200 OK · JWT Verified",
    latency: "9ms",
    output: `GET /api/tenders/active  [no token]   -> 401 Unauthorized
GET /api/tenders/active  [ROLE_BIDDER] -> 200 OK (signature valid)`,
  },
  data: {
    status: "HIBERNATE FETCH · 1 SQL round trip",
    latency: "14ms",
    output: `BEFORE (N+1) : 41 SQL queries  |  186ms
AFTER  (JOIN):  1 SQL query    |   14ms  (Lighthouse 90+)`,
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
    }, prefersReducedMotion ? 50 : 280);
  };

  return (
    <section id="capabilities" className="scroll-mt-24 hud-divider relative py-20 md:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-site">
        <RevealSection className="max-w-hero mb-10">
          <span className="hud-eyebrow mb-4">HOLO_WORKBENCH // EXECUTABLE</span>
          <h2 className="heading-2 text-white">
            Architecture patterns &amp;{" "}
            <span className="cyber-accent-text">interactive console</span>
          </h2>
          <p className="body-6 text-ink-muted mt-3">
            Switch modules and hit <strong className="text-cyber-emerald font-semibold">RUN</strong> to preview simulated output for each backend pattern.
          </p>
        </RevealSection>

        <RevealSection>
          <div
            role="tablist"
            aria-label="Engineering workbench tabs"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-cyber-cyan/25 bg-[#070B1E]/85 p-1.5 backdrop-blur-xl mb-6"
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
                  className={`relative rounded-xl px-4 py-2 font-mono text-xs font-semibold transition-colors ${
                    isSelected ? "text-[#02050E]" : "text-ink-muted hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="cyber-tab-beam"
                      transition={{ duration: prefersReducedMotion ? 0.01 : 0.32, ease: BASE_EASE }}
                      className="absolute inset-0 rounded-xl shadow-[0_0_24px_-6px_rgba(0,240,255,0.85)]"
                      style={{
                        background: "linear-gradient(115deg, #00F0FF 0%, #8B5CF6 60%, #10F5A0 100%)",
                      }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div
            id={`panel-${activeTab.id}`}
            role="tabpanel"
            className="hud-panel hud-corners grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-6 overflow-hidden"
          >
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: BASE_EASE }}
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyber-cyan mb-2">
                    MODULE // {activeTab.codeLanguage}
                  </div>
                  <h3 className="heading-5 text-white">{activeTab.title}</h3>
                  <p className="body-6 text-ink-muted mt-3">{activeTab.description}</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {activeTab.skills.map((skill) => (
                      <span key={skill} className="term-chip">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <p className="font-mono text-[11px] text-ink-subtle">
                Click RUN inside the editor to simulate sample output. No live database connected.
              </p>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-cyber-cyan/25 bg-[#030510] overflow-hidden flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 border-b border-cyber-cyan/15 bg-[#070B1E]/90">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-cyber-crimson/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-cyber-amber/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-cyber-emerald/80" />
                  </div>
                  <span className="font-mono text-xs text-white truncate">
                    {activeTab.codeTitle}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRun}
                    disabled={runState === "running"}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-cyber-emerald/45 bg-cyber-emerald/15 px-3 py-1 font-mono text-[11px] font-semibold text-cyber-emerald hover:bg-cyber-emerald/25 transition-colors disabled:opacity-60"
                  >
                    {runState === "running" ? (
                      <>
                        <CircleNotch size={12} weight="bold" className="animate-spin" aria-hidden="true" />
                        RUNNING
                      </>
                    ) : (
                      <>
                        <Play size={12} weight="fill" aria-hidden="true" />
                        RUN
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-cyber-cyan/25 bg-cyber-cyan/10 px-2.5 py-1 font-mono text-[11px] text-cyber-cyan hover:bg-cyber-cyan/20 transition-colors"
                  >
                    {copiedCode ? (
                      <>
                        <Check size={12} weight="bold" className="text-cyber-emerald" aria-hidden="true" />
                        COPIED
                      </>
                    ) : (
                      <>
                        <Copy size={12} weight="bold" aria-hidden="true" />
                        COPY
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="p-4 flex-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2, ease: BASE_EASE }}
                  >
                    <SyntaxCode code={activeTab.codeSnippet} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Interactive Simulated Output Console */}
              <div className="border-t border-cyber-cyan/15 bg-[#050816] px-4 py-3">
                <AnimatePresence mode="wait">
                  {runState === "done" ? (
                    <motion.div
                      key={`out-${activeTab.id}`}
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2, ease: BASE_EASE }}
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider mb-2">
                        <span className="text-cyber-emerald font-semibold">{simOutput.status}</span>
                        <span className="text-cyber-cyan">{simOutput.latency} (simulated)</span>
                      </div>
                      <pre className="overflow-x-auto font-mono text-[11px] leading-5 text-ink-secondary">
                        <code>{simOutput.output}</code>
                      </pre>
                    </motion.div>
                  ) : (
                    <div className="flex items-center justify-between font-mono text-[11px] text-ink-subtle">
                      <span>
                        {runState === "running"
                          ? "Executing illustrative sample..."
                          : "Output console ready — press RUN to simulate execution"}
                      </span>
                      <span className="text-cyber-cyan/70">{activeTab.codeLanguage}</span>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </RevealSection>

        <RevealSection className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {TOOL_GROUPS.map((group, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            const tone = TONES[idx % TONES.length];
            return (
              <TiltCard
                key={group.category}
                maxTilt={5}
                className="hud-card p-5 hover:border-cyber-cyan/35 transition-colors"
              >
                <span
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border mb-4 ${tone}`}
                >
                  <Icon size={18} weight="duotone" aria-hidden="true" />
                </span>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-white mb-3">
                  {group.category}
                </h3>
                <ul className="flex flex-col gap-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="caption-2 text-ink-muted">
                      {item}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            );
          })}
        </RevealSection>
      </div>
    </section>
  );
}
