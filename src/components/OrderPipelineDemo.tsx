"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowCounterClockwise,
  Check,
  Database,
  FlowArrow,
  MagnifyingGlass,
  ShieldCheck,
  Warning,
  Wrench,
} from "@phosphor-icons/react";
import { ORDER_STAGES } from "@/lib/portfolio-data";
import { BASE_EASE, usePrefersReducedMotion } from "./MotionPrimitives";
import type { PipelineSimState } from "./GlyphHeroCanvas";

interface OrderPipelineDemoProps {
  externalTriggerCount?: number;
  simState: PipelineSimState;
  onSimStateChange: (next: PipelineSimState) => void;
}

const SHORT_LABEL: Record<string, string> = {
  created: "Intake",
  inventory: "Stock",
  sap: "SAP",
  fulfillment: "Ship",
  settled: "Closed",
};

const TRACE_BARS = [32, 38, 35, 44, 48, 42, 56, 62, 58, 72, 86, 94];

export function OrderPipelineDemo({
  externalTriggerCount = 0,
  simState,
  onSimStateChange,
}: OrderPipelineDemoProps) {
  const [selectedIdx, setSelectedIdx] = useState<number>(2);
  const [viewMode, setViewMode] = useState<"pipeline" | "query" | "auth">("pipeline");
  const [clocks, setClocks] = useState({ ist: "21:05", est: "10:35" });
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const ist = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
        const est = new Intl.DateTimeFormat("en-GB", {
          timeZone: "America/New_York",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
        setClocks({ ist, est });
      } catch {
        setClocks({ ist: "21:05", est: "10:35" });
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (externalTriggerCount > 0) {
      setViewMode("pipeline");
      onSimStateChange("stuck");
      setSelectedIdx(2);
    }
  }, [externalTriggerCount, onSimStateChange]);

  const stuckIdx = 2;
  const currentStage = ORDER_STAGES[selectedIdx];
  const isStuckHere = (simState === "stuck" || simState === "tracing") && selectedIdx === stuckIdx;

  const badgeTone =
    simState === "stuck"
      ? "border-sem-err/30 bg-sem-err/10 text-sem-err"
      : simState === "tracing"
      ? "border-sem-warn/30 bg-sem-warn/10 text-sem-warn"
      : "border-sem-ok/30 bg-sem-ok/10 text-sem-ok";

  const statusText =
    simState === "stuck"
      ? "Stuck at step 03"
      : simState === "tracing"
      ? "Tracing root cause"
      : simState === "resolved"
      ? "Recovered"
      : "All stages clear";

  const handlePrimaryAction = () => {
    setViewMode("pipeline");
    if (simState === "healthy" || simState === "resolved") {
      onSimStateChange("stuck");
      setSelectedIdx(stuckIdx);
    } else if (simState === "stuck") {
      onSimStateChange("tracing");
      setSelectedIdx(stuckIdx);
    } else {
      onSimStateChange("resolved");
      setSelectedIdx(stuckIdx);
    }
  };

  const handleReset = () => {
    onSimStateChange("healthy");
    setSelectedIdx(2);
  };

  return (
    <div id="pipeline-demo" className="console-shell scroll-mt-24">
      {/* Subtle window title bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-inkbg-deep/80 px-4 sm:px-5 h-11">
        <div className="flex items-center gap-3 min-w-0">
          <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          </div>
          <span className="font-mono text-xs text-txt-primary truncate">
            HPI Galaxy · Order Trace
          </span>
          <span className="hidden md:inline meta-mono">· ORD_48291</span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden sm:inline meta-mono">
            IST {clocks.ist} · EST {clocks.est}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] tabular-nums ${badgeTone}`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                simState === "stuck"
                  ? "bg-sem-err"
                  : simState === "tracing"
                  ? "bg-sem-warn"
                  : "bg-sem-ok"
              }`}
              aria-hidden="true"
            />
            {statusText}
          </span>
        </div>
      </div>

      {/* App layout: compact sidebar + live main canvas */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Sidebar */}
        <aside className="hidden lg:flex lg:col-span-2 flex-col justify-between border-r border-line bg-inkbg-deep/40 p-3">
          <div className="flex flex-col gap-1">
            <p className="px-2.5 pt-1 pb-2 font-mono text-[11px] text-txt-muted">
              Monitor
            </p>
            {[
              { id: "pipeline" as const, label: "Pipeline", icon: FlowArrow },
              { id: "query" as const, label: "DB2 query", icon: Database },
              { id: "auth" as const, label: "Auth log", icon: ShieldCheck },
            ].map((item) => {
              const Icon = item.icon;
              const active = viewMode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setViewMode(item.id)}
                  className={`relative flex items-center gap-2.5 rounded-md px-2.5 h-8 text-left text-[13px] transition-colors duration-150 ${
                    active
                      ? "text-txt-primary font-medium"
                      : "text-txt-muted hover:text-txt-primary hover:bg-inkbg-raised/40"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="console-sidebar-pill"
                      transition={{ duration: prefersReducedMotion ? 0.01 : 0.24, ease: BASE_EASE }}
                      className="absolute inset-0 rounded-md bg-inkbg-raised"
                      aria-hidden="true"
                    />
                  )}
                  <Icon size={15} weight="regular" className="relative z-10" aria-hidden="true" />
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-lg border border-line bg-inkbg-card p-3">
            <p className="font-mono text-[11px] text-txt-muted">Shift window</p>
            <p className="text-xs text-txt-primary mt-1 font-medium">US business hours</p>
            <p className="text-[11px] text-txt-muted mt-0.5">Bengaluru, India</p>
          </div>
        </aside>

        {/* Main Console Workspace */}
        <div className="lg:col-span-10 p-4 sm:p-6 flex flex-col gap-5">
          {/* 4 real resume KPI cards (mirroring unslop-hero-after dashboard strip) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-xl border border-line bg-inkbg-deep/50 p-4">
              <div className="text-xs text-txt-muted">Security impact</div>
              <div className="text-2xl sm:text-3xl font-medium text-txt-primary tabular-nums mt-2 tracking-[-0.02em]">
                30%
              </div>
              <div className="text-xs text-sem-ok mt-1.5">Fewer unauthorized logins</div>
            </div>

            <div className="rounded-xl border border-line bg-inkbg-deep/50 p-4">
              <div className="text-xs text-txt-muted">Platform scale</div>
              <div className="text-2xl sm:text-3xl font-medium text-txt-primary tabular-nums mt-2 tracking-[-0.02em]">
                500+
              </div>
              <div className="text-xs text-txt-secondary mt-1.5">Users planned at KSCST</div>
            </div>

            <div className="rounded-xl border border-line bg-inkbg-deep/50 p-4 flex items-end justify-between gap-2">
              <div className="min-w-0">
                <div className="text-xs text-txt-muted">Performance</div>
                <div className="text-2xl sm:text-3xl font-medium text-txt-primary tabular-nums mt-2 tracking-[-0.02em]">
                  90+
                </div>
                <div className="text-xs text-sem-ok mt-1.5">Lighthouse score</div>
              </div>
              {/* Quiet mini vertical bar chart — only last bar carries the accent (unslop rule!) */}
              <div className="hidden sm:flex items-end gap-[3px] h-12 shrink-0" aria-hidden="true">
                {TRACE_BARS.slice(-7).map((h, i, arr) => (
                  <span
                    key={i}
                    className={`w-[5px] rounded-[2px] ${
                      i === arr.length - 1 ? "bg-cobalt-soft" : "bg-white/10"
                    }`}
                    style={{ height: `${Math.round(h * 0.48)}px` }}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-line bg-inkbg-deep/50 p-4">
              <div className="text-xs text-txt-muted">Credentials</div>
              <div className="text-2xl sm:text-3xl font-medium text-txt-primary tabular-nums mt-2 tracking-[-0.02em]">
                2026
              </div>
              <div className="text-xs text-cobalt-soft mt-1.5">2x Anthropic Claude</div>
            </div>
          </div>

          {/* Mobile view switcher */}
          <div className="flex lg:hidden items-center gap-1 rounded-lg border border-line bg-inkbg-deep p-1">
            {[
              { id: "pipeline" as const, label: "Pipeline" },
              { id: "query" as const, label: "DB2 query" },
              { id: "auth" as const, label: "Auth log" },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setViewMode(item.id)}
                className={`relative flex-1 rounded-md h-8 text-xs font-medium transition-colors duration-150 ${
                  viewMode === item.id
                    ? "text-txt-primary"
                    : "text-txt-muted"
                }`}
              >
                {viewMode === item.id && (
                  <motion.span
                    layoutId="console-mobile-pill"
                    transition={{ duration: prefersReducedMotion ? 0.01 : 0.24, ease: BASE_EASE }}
                    className="absolute inset-0 rounded-md bg-inkbg-raised"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            ))}
          </div>

          {/* Interactive Workspace Body */}
          {viewMode === "pipeline" && (
            <div className="rounded-xl border border-line bg-inkbg-deep/60 overflow-hidden">
              {/* Machined 5-node routing rail */}
              <div className="px-4 sm:px-6 py-6 sm:py-7 border-b border-line">
                <div className="relative flex items-center justify-between gap-2 max-w-[820px] mx-auto">
                  <div
                    className="absolute left-5 right-5 top-5 h-px bg-line-strong"
                    aria-hidden="true"
                  />

                  {ORDER_STAGES.map((stage, idx) => {
                    const isSelected = idx === selectedIdx;
                    const isBlocked = simState === "stuck" && idx === stuckIdx;
                    const isTracing = simState === "tracing" && idx === stuckIdx;
                    const isCleared = simState === "resolved" && idx === stuckIdx;
                    const isDownstreamWait =
                      (simState === "stuck" || simState === "tracing") && idx > stuckIdx;

                    let nodeStyle =
                      "border-line-strong bg-inkbg-card text-txt-secondary hover:border-line-bright";
                    let stateCaption = "Clear";
                    let captionColor = "text-txt-muted";

                    if (isBlocked) {
                      nodeStyle = "border-sem-err bg-sem-err/15 text-sem-err";
                      stateCaption = "Blocked";
                      captionColor = "text-sem-err";
                    } else if (isTracing) {
                      nodeStyle = "border-sem-warn bg-sem-warn/15 text-sem-warn";
                      stateCaption = "Tracing";
                      captionColor = "text-sem-warn";
                    } else if (isCleared) {
                      nodeStyle = "border-sem-ok bg-sem-ok/15 text-sem-ok";
                      stateCaption = "Cleared";
                      captionColor = "text-sem-ok";
                    } else if (isDownstreamWait) {
                      nodeStyle = "border-line bg-inkbg-deep text-txt-muted opacity-55";
                      stateCaption = "Waiting";
                    } else if (isSelected) {
                      nodeStyle = "border-cobalt-soft bg-cobalt/15 text-txt-primary";
                      stateCaption = "Active";
                      captionColor = "text-cobalt-soft";
                    }

                    return (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => setSelectedIdx(idx)}
                        className="relative z-10 flex flex-col items-center gap-2 focus:outline-none group"
                      >
                        <span
                          className={`flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-lg border font-mono text-xs tabular-nums transition-[background-color,border-color,color,transform] duration-150 ease-base group-active:scale-[0.96] ${nodeStyle}`}
                        >
                          0{idx + 1}
                        </span>
                        <span className="text-center">
                          <span className="block text-xs font-medium text-txt-primary leading-4">
                            {SHORT_LABEL[stage.id] ?? stage.label}
                          </span>
                          <span className={`hidden sm:block font-mono text-[11px] leading-4 ${captionColor}`}>
                            {stateCaption}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Detail readout + live action control */}
              <div className="px-4 sm:px-6 py-4 bg-inkbg-card/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${simState}-${selectedIdx}`}
                    initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                    animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: 0.16, ease: BASE_EASE }}
                    className="min-w-0"
                  >
                    <div className="flex items-center gap-2 meta-mono mb-1">
                      <span>Stage 0{selectedIdx + 1}</span>
                      <span>·</span>
                      <span>{currentStage.system}</span>
                    </div>
                    <div className="text-sm font-medium text-txt-primary">
                      {currentStage.label}
                    </div>
                    <p className="text-xs sm:text-[13px] text-txt-secondary mt-1 max-w-[54ch]">
                      {isStuckHere && simState === "stuck"
                        ? currentStage.incidentCause
                        : isStuckHere && simState === "tracing"
                        ? currentStage.resolutionStep
                        : simState === "resolved" && selectedIdx === stuckIdx
                        ? "Stage 03 cleared. Downstream order flow and fulfillment resumed normally."
                        : currentStage.normalNote}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrimaryAction}
                    className={
                      simState === "stuck"
                        ? "inline-flex items-center gap-1.5 rounded-lg bg-sem-warn px-3.5 h-9 text-xs font-medium text-[#171104] transition-opacity hover:opacity-90 active:scale-[0.98]"
                        : simState === "tracing"
                        ? "inline-flex items-center gap-1.5 rounded-lg bg-sem-ok px-3.5 h-9 text-xs font-medium text-[#04170E] transition-opacity hover:opacity-90 active:scale-[0.98]"
                        : "btn-primary-sm h-9 px-3.5 rounded-lg"
                    }
                  >
                    {simState === "healthy" || simState === "resolved" ? (
                      <>
                        <Warning size={14} weight="regular" aria-hidden="true" />
                        Simulate stuck order
                      </>
                    ) : simState === "stuck" ? (
                      <>
                        <MagnifyingGlass size={14} weight="regular" aria-hidden="true" />
                        Trace root cause
                      </>
                    ) : (
                      <>
                        <Wrench size={14} weight="regular" aria-hidden="true" />
                        Apply fix and resume
                      </>
                    )}
                  </button>

                  {simState !== "healthy" && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="btn-secondary-sm h-9 px-3 rounded-lg"
                      aria-label="Reset simulation"
                    >
                      <ArrowCounterClockwise size={14} weight="regular" aria-hidden="true" />
                      Reset
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {viewMode === "query" && (
            <div className="rounded-xl border border-line bg-inkbg-deep p-5 font-mono text-xs leading-6 overflow-x-auto">
              <p className="text-txt-muted mb-3">
                -- Sample IBM DB2 stuck-order diagnostic query (illustrative)
              </p>
              <pre className="text-txt-primary tabular-nums">
                <code>{`SELECT ORDER_NO, STATUS, HOLD_FLAG, MODIFYTS
FROM YFS_ORDER_HEADER
WHERE STATUS IN ('1500', '3200')
  AND HOLD_FLAG = 'Y'
ORDER BY MODIFYTS ASC;`}</code>
              </pre>
              <div className="mt-4 pt-3 border-t border-line flex items-center justify-between text-sem-ok">
                <span className="inline-flex items-center gap-1.5">
                  <Check size={13} weight="regular" aria-hidden="true" />
                  2 sample rows returned · ORD_48291 flagged for SAP replay
                </span>
                <span className="text-txt-muted">18ms</span>
              </div>
            </div>
          )}

          {viewMode === "auth" && (
            <div className="rounded-xl border border-line bg-inkbg-deep p-5 font-mono text-xs leading-6 overflow-x-auto">
              <p className="text-txt-muted mb-3">
                # Spring Security JWT gate check (sample verification)
              </p>
              <div className="flex flex-col gap-1.5 tabular-nums">
                <div className="flex items-center justify-between gap-4 border-b border-line pb-1.5">
                  <span className="text-txt-secondary">GET /api/tenders/active [no token]</span>
                  <span className="text-sem-err">401 Unauthorized</span>
                </div>
                <div className="flex items-center justify-between gap-4 border-b border-line pb-1.5">
                  <span className="text-txt-secondary">GET /api/tenders/active [expired jwt]</span>
                  <span className="text-sem-warn">403 Forbidden</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-txt-primary">GET /api/tenders/active [ROLE_BIDDER]</span>
                  <span className="text-sem-ok">200 OK · 9ms</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
