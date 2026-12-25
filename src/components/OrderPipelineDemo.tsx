"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle,
  WarningCircle,
  ArrowCounterClockwise,
  MagnifyingGlass,
  Wrench,
  Clock,
  Info,
} from "@phosphor-icons/react";
import { ORDER_STAGES } from "@/lib/portfolio-data";
import { BASE_EASE, usePrefersReducedMotion } from "./MotionPrimitives";

type SimState = "healthy" | "stuck" | "tracing" | "resolved";

const PLAIN_LABELS: Record<string, { title: string; role: string }> = {
  created: { title: "Order received", role: "Web / Mobile API" },
  inventory: { title: "Stock reserved", role: "IBM Sterling OMS" },
  sap: { title: "SAP ERP sync", role: "OMS ↔ SAP" },
  fulfillment: { title: "Warehouse ship", role: "Fulfillment center" },
  settled: { title: "Order completed", role: "Closed & audited" },
};

const WORKFLOW_STEPS = [
  { id: "stuck", num: "1", label: "Break order" },
  { id: "tracing", num: "2", label: "Find cause" },
  { id: "resolved", num: "3", label: "Fix & resume" },
] as const;

interface OrderPipelineDemoProps {
  externalTriggerCount: number;
}

export function OrderPipelineDemo({ externalTriggerCount }: OrderPipelineDemoProps) {
  const [simState, setSimState] = useState<SimState>("healthy");
  const [stuckIndex, setStuckIndex] = useState<number>(2);
  const [selectedIndex, setSelectedIndex] = useState<number>(2);
  const [times, setTimes] = useState<{ ist: string; est: string; utc: string } | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      const fmt = (tz: string, includeSec = false) =>
        new Intl.DateTimeFormat("en-GB", {
          timeZone: tz,
          hour: "2-digit",
          minute: "2-digit",
          ...(includeSec ? { second: "2-digit" } : {}),
          hour12: false,
        }).format(now);
      setTimes({
        ist: fmt("Asia/Kolkata"),
        est: fmt("America/New_York"),
        utc: fmt("UTC", true),
      });
    };

    updateTimes();
    const timer = window.setInterval(updateTimes, 15000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (externalTriggerCount > 0) {
      setStuckIndex(2);
      setSelectedIndex(2);
      setSimState("stuck");
    }
  }, [externalTriggerCount]);

  const activeStage = ORDER_STAGES[selectedIndex];
  const activeMeta = PLAIN_LABELS[activeStage.id] ?? {
    title: activeStage.label,
    role: activeStage.system,
  };
  const isStuckHere =
    simState !== "healthy" && simState !== "resolved" && selectedIndex === stuckIndex;

  const palette = {
    healthy: {
      code: "ALL OK",
      stroke: "#00F0FF",
      secondaryStroke: "#10F5A0",
      glow: "rgba(0, 240, 255, 0.30)",
      text: "text-cyber-emerald",
      pill: "border-cyber-emerald/45 bg-cyber-emerald/10 text-cyber-emerald",
      ringTop: "5/5",
      ringSub: "HEALTHY",
      activeRow:
        "border-cyber-cyan/55 bg-cyber-cyan/10 shadow-[0_0_22px_-12px_rgba(0,240,255,0.85)]",
      stepActive: 0,
    },
    stuck: {
      code: "ORDER STUCK",
      stroke: "#FF3B6B",
      secondaryStroke: "#FFB800",
      glow: "rgba(255, 59, 107, 0.38)",
      text: "text-cyber-crimson",
      pill: "border-cyber-crimson/50 bg-cyber-crimson/15 text-cyber-crimson",
      ringTop: `0${stuckIndex + 1}`,
      ringSub: "BLOCKED",
      activeRow:
        "border-cyber-crimson/60 bg-cyber-crimson/15 shadow-[0_0_24px_-12px_rgba(255,59,107,0.9)]",
      stepActive: 1,
    },
    tracing: {
      code: "INVESTIGATING",
      stroke: "#FFB800",
      secondaryStroke: "#00F0FF",
      glow: "rgba(255, 184, 0, 0.34)",
      text: "text-cyber-amber",
      pill: "border-cyber-amber/50 bg-cyber-amber/15 text-cyber-amber",
      ringTop: `0${stuckIndex + 1}`,
      ringSub: "TRACING",
      activeRow:
        "border-cyber-amber/60 bg-cyber-amber/15 shadow-[0_0_24px_-12px_rgba(255,184,0,0.85)]",
      stepActive: 2,
    },
    resolved: {
      code: "RECOVERED",
      stroke: "#10F5A0",
      secondaryStroke: "#00F0FF",
      glow: "rgba(16, 245, 160, 0.38)",
      text: "text-cyber-emerald",
      pill: "border-cyber-emerald/45 bg-cyber-emerald/15 text-cyber-emerald",
      ringTop: "5/5",
      ringSub: "FIXED",
      activeRow:
        "border-cyber-emerald/55 bg-cyber-emerald/10 shadow-[0_0_22px_-12px_rgba(16,245,160,0.85)]",
      stepActive: 3,
    },
  }[simState];

  const logLine = useMemo(() => {
    const ts = times?.utc ?? "12:00:00";
    if (simState === "healthy") {
      return `[OK] ${ts} Sample order flowing normally across all 5 stages.`;
    }
    if (simState === "stuck") {
      return `[ERR] ${ts} ${ORDER_STAGES[stuckIndex].incidentTitle} — click Investigate to trace.`;
    }
    if (simState === "tracing") {
      return `[TRACE] ${ts} Root cause found at step 0${stuckIndex + 1}. Ready to apply fix.`;
    }
    return `[FIXED] ${ts} Step 0${stuckIndex + 1} cleared and downstream queue resumed.`;
  }, [simState, stuckIndex, times]);

  return (
    <div id="pipeline-demo" className="relative">
      {/* Reactive glow halo */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-3xl blur-3xl opacity-55 transition-colors duration-700"
        style={{ background: `radial-gradient(circle at 50% 30%, ${palette.glow}, transparent 70%)` }}
        aria-hidden="true"
      />

      <div className="hud-panel hud-corners overflow-hidden">
        {/* Crystal-clear Human Title Bar */}
        <div className="border-b border-cyber-cyan/15 bg-[#060B1E]/90 px-4 sm:px-5 py-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] rounded border border-cyber-cyan/35 bg-cyber-cyan/10 px-2 py-0.5 text-cyber-cyan shrink-0">
                Interactive Demo
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${palette.pill}`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    simState === "stuck"
                      ? "bg-cyber-crimson animate-pulse-dot"
                      : simState === "tracing"
                        ? "bg-cyber-amber animate-pulse-dot"
                        : "bg-cyber-emerald"
                  }`}
                  aria-hidden="true"
                />
                {palette.code}
              </span>
            </div>

            <div className="flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
              <Clock size={12} weight="bold" className="text-cyber-cyan" aria-hidden="true" />
              <span>IST {times ? times.ist : "00:00"}</span>
              <span className="text-cyber-cyan/40">|</span>
              <span>EST {times ? times.est : "00:00"}</span>
            </div>
          </div>

          <h2 className="text-sm sm:text-base font-semibold text-white mt-2">
            How I debug a stuck order in IBM Sterling OMS
          </h2>
          <p className="caption-5 text-ink-muted mt-0.5">
            Click any stage below to inspect it, or trigger a failure to walk through my fix workflow.
          </p>
        </div>

        <div className="p-4 sm:p-5">
          {/* 3-Step Visual Workflow Progress Bar */}
          <div
            className="grid grid-cols-3 gap-2 mb-4"
            aria-label="Troubleshooting demo progress"
          >
            {WORKFLOW_STEPS.map((step, i) => {
              const stepNum = i + 1;
              const isCompleted = palette.stepActive > stepNum || simState === "resolved";
              const isCurrent = palette.stepActive === stepNum;
              return (
                <div
                  key={step.id}
                  className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] flex items-center gap-1.5 transition-colors duration-300 ${
                    isCurrent
                      ? simState === "stuck"
                        ? "border-cyber-crimson/60 bg-cyber-crimson/15 text-cyber-crimson"
                        : simState === "tracing"
                          ? "border-cyber-amber/60 bg-cyber-amber/15 text-cyber-amber"
                          : "border-cyber-emerald/55 bg-cyber-emerald/15 text-cyber-emerald"
                      : isCompleted
                        ? "border-cyber-emerald/35 bg-cyber-emerald/10 text-cyber-emerald"
                        : "border-white/10 bg-white/[0.025] text-ink-subtle"
                  }`}
                >
                  <span className="font-bold shrink-0">{step.num}.</span>
                  <span className="truncate">{step.label}</span>
                </div>
              );
            })}
          </div>

          {/* Orbital Status Ring + Plain-English Readout */}
          <div className="flex items-center gap-4 rounded-2xl border border-cyber-cyan/15 bg-[#040714]/90 p-3.5 sm:p-4 mb-4">
            <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 flex items-center justify-center">
              <svg
                viewBox="0 0 120 120"
                className="h-full w-full animate-orbit-spin"
                aria-hidden="true"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke={palette.stroke}
                  strokeOpacity="0.30"
                  strokeWidth="1.5"
                  strokeDasharray="10 8"
                />
                <circle cx="60" cy="8" r="3.5" fill={palette.stroke} />
                <circle cx="112" cy="60" r="2.5" fill={palette.secondaryStroke} />
              </svg>
              <svg
                viewBox="0 0 120 120"
                className="absolute inset-0 h-full w-full animate-orbit-reverse"
                aria-hidden="true"
              >
                <circle
                  cx="60"
                  cy="60"
                  r="39"
                  fill="none"
                  stroke={palette.secondaryStroke}
                  strokeOpacity="0.45"
                  strokeWidth="2"
                  strokeDasharray="48 18"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className={`font-mono text-xs sm:text-sm font-bold ${palette.text}`}>
                  {palette.ringTop}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-ink-muted">
                  {palette.ringSub}
                </span>
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-cyber-cyan mb-1">
                {isStuckHere && simState === "stuck"
                  ? "What went wrong"
                  : isStuckHere && simState === "tracing"
                    ? "How I fix it"
                    : simState === "resolved"
                      ? "Outcome"
                      : `Step 0${selectedIndex + 1} · ${activeMeta.role}`}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeStage.id}-${simState}`}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                  animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: BASE_EASE }}
                >
                  <div className="title-4 text-white font-semibold">
                    {activeMeta.title}
                  </div>
                  {isStuckHere && simState === "stuck" && (
                    <p className="body-6 text-cyber-crimson mt-0.5 text-xs">
                      {activeStage.incidentTitle}: {activeStage.incidentCause}
                    </p>
                  )}
                  {isStuckHere && simState === "tracing" && (
                    <p className="body-6 text-cyber-amber mt-0.5 text-xs">
                      {activeStage.resolutionStep}
                    </p>
                  )}
                  {!isStuckHere && simState !== "resolved" && (
                    <p className="body-6 text-ink-muted mt-0.5 text-xs">
                      {activeStage.normalNote}
                    </p>
                  )}
                  {simState === "resolved" && (
                    <p className="body-6 text-cyber-emerald mt-0.5 text-xs">
                      Order resumed cleanly and downstream stages are synchronized again.
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Connected 5-Stage Order Pipeline */}
          <ol className="relative flex flex-col" aria-label="Order lifecycle stages">
            {ORDER_STAGES.map((stage, idx) => {
              const info = PLAIN_LABELS[stage.id] ?? { title: stage.label, role: stage.system };
              const isSelected = idx === selectedIndex;
              const isAlert =
                (simState === "stuck" || simState === "tracing") && idx === stuckIndex;
              const isBlocked =
                (simState === "stuck" || simState === "tracing") && idx > stuckIndex;
              const isFixed = simState === "resolved" && idx === stuckIndex;

              return (
                <li key={stage.id} className="relative">
                  {/* Vertical connector line between stages */}
                  {idx < ORDER_STAGES.length - 1 && (
                    <span
                      className={`absolute left-[27px] top-[44px] h-[10px] w-[2px] ${
                        simState !== "healthy" && simState !== "resolved" && idx >= stuckIndex
                          ? "bg-white/15"
                          : "bg-cyber-cyan/40"
                      }`}
                      aria-hidden="true"
                    />
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className={`w-full mb-2 last:mb-0 flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-left transition-[border-color,background-color,box-shadow,transform] duration-200 active:scale-[0.99] ${
                      isAlert || isFixed
                        ? palette.activeRow
                        : isSelected
                          ? "border-cyber-cyan/55 bg-cyber-cyan/10 shadow-[0_0_22px_-12px_rgba(0,240,255,0.8)]"
                          : "border-white/[0.08] bg-white/[0.025] hover:border-cyber-violet/45 hover:bg-cyber-violet/[0.08]"
                    }`}
                    aria-pressed={isSelected}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border font-mono text-[11px] font-bold ${
                          isAlert
                            ? simState === "tracing"
                              ? "border-cyber-amber/60 bg-cyber-amber/20 text-cyber-amber"
                              : "border-cyber-crimson/60 bg-cyber-crimson/20 text-cyber-crimson"
                            : isSelected || isFixed
                              ? "border-cyber-cyan/50 bg-cyber-cyan/15 text-cyber-cyan"
                              : "border-white/10 bg-white/[0.03] text-ink-subtle"
                        }`}
                      >
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <div
                          className={`text-xs font-semibold truncate ${
                            isBlocked ? "text-ink-subtle" : "text-white"
                          }`}
                        >
                          {info.title}
                        </div>
                        <div className="font-mono text-[11px] text-ink-muted truncate">
                          {info.role}
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0">
                      {isAlert ? (
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                            simState === "tracing"
                              ? "border-cyber-amber/50 bg-cyber-amber/15 text-cyber-amber"
                              : "border-cyber-crimson/50 bg-cyber-crimson/15 text-cyber-crimson"
                          }`}
                        >
                          <WarningCircle size={11} weight="fill" aria-hidden="true" />
                          {simState === "tracing" ? "TRACING" : "STUCK"}
                        </span>
                      ) : isBlocked ? (
                        <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-ink-subtle">
                          WAITING
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-cyber-emerald/35 bg-cyber-emerald/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cyber-emerald">
                          <CheckCircle size={11} weight="fill" aria-hidden="true" />
                          {isFixed ? "FIXED" : "OK"}
                        </span>
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Action Buttons */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {simState === "healthy" && (
              <button
                type="button"
                onClick={() => {
                  const target = selectedIndex === 4 ? 2 : selectedIndex;
                  setStuckIndex(target);
                  setSelectedIndex(target);
                  setSimState("stuck");
                }}
                className="btn-primary text-xs py-2 px-4"
              >
                <WarningCircle size={15} weight="bold" aria-hidden="true" />
                SIMULATE STUCK ORDER
              </button>
            )}
            {simState === "stuck" && (
              <button
                type="button"
                onClick={() => {
                  setSelectedIndex(stuckIndex);
                  setSimState("tracing");
                }}
                className="btn-primary text-xs py-2 px-4"
              >
                <MagnifyingGlass size={15} weight="bold" aria-hidden="true" />
                INVESTIGATE ROOT CAUSE
              </button>
            )}
            {simState === "tracing" && (
              <button
                type="button"
                onClick={() => setSimState("resolved")}
                className="btn-primary text-xs py-2 px-4"
              >
                <Wrench size={15} weight="bold" aria-hidden="true" />
                APPLY FIX &amp; RESUME
              </button>
            )}
            {simState !== "healthy" && (
              <button
                type="button"
                onClick={() => setSimState("healthy")}
                className="btn-secondary text-xs py-2 px-3.5"
              >
                <ArrowCounterClockwise size={15} weight="bold" aria-hidden="true" />
                RESET
              </button>
            )}
          </div>

          {/* Live Status Footer */}
          <div className="mt-3 rounded-xl border border-cyber-cyan/15 bg-[#030510] px-3 py-2 font-mono text-[11px] overflow-x-auto whitespace-nowrap">
            <span className={palette.text}>{logLine}</span>
          </div>

          <p className="mt-2.5 flex items-center gap-1.5 font-mono text-[10px] text-ink-subtle">
            <Info size={12} weight="bold" className="shrink-0 text-cyber-cyan/70" aria-hidden="true" />
            <span>Simulated example only — no real employer or client data is shown.</span>
          </p>
        </div>
      </div>
    </div>
  );
}
