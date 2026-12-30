"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowCounterClockwise,
  Check,
  Clock,
  Database,
  FlowArrow,
  MagnifyingGlass,
  ShieldCheck,
  Warning,
  Wrench,
} from "@phosphor-icons/react";
import { ORDER_STAGES } from "@/lib/portfolio-data";
import { BASE_EASE, usePrefersReducedMotion } from "./MotionPrimitives";

export type PipelineSimState = "healthy" | "stuck" | "tracing" | "resolved";

interface OrderTraceStudioProps {
  externalTriggerCount?: number;
}

const SHORT_LABEL: Record<string, string> = {
  created: "Capture",
  inventory: "Stock",
  sap: "SAP",
  fulfillment: "Fulfill",
  settled: "Closed",
};

const SIDEBAR_TABS = [
  { id: "pipeline" as const, label: "Pipeline", icon: FlowArrow },
  { id: "query" as const, label: "DB2 query", icon: Database },
  { id: "auth" as const, label: "Auth log", icon: ShieldCheck },
  { id: "shift" as const, label: "Coverage", icon: Clock },
];

type TabId = (typeof SIDEBAR_TABS)[number]["id"];

export function OrderTraceStudio({ externalTriggerCount = 0 }: OrderTraceStudioProps) {
  const [simState, setSimState] = useState<PipelineSimState>("healthy");
  const [selectedIdx, setSelectedIdx] = useState<number>(2);
  const [viewMode, setViewMode] = useState<TabId>("pipeline");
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
      setSimState("stuck");
      setSelectedIdx(2);
    }
  }, [externalTriggerCount]);

  const stuckIdx = 2;
  const currentStage = ORDER_STAGES[selectedIdx];
  const isStuckHere = (simState === "stuck" || simState === "tracing") && selectedIdx === stuckIdx;

  const statusTone =
    simState === "stuck"
      ? { dot: "bg-sem-err", pill: "border-sem-err/30 bg-sem-err/10 text-sem-err", label: "Incident at 03" }
      : simState === "tracing"
      ? { dot: "bg-sem-warn", pill: "border-sem-warn/30 bg-sem-warn/10 text-sem-warn", label: "Tracing cause" }
      : simState === "resolved"
      ? { dot: "bg-sem-ok", pill: "border-sem-ok/30 bg-sem-ok/10 text-sem-ok", label: "Recovered" }
      : { dot: "bg-sem-ok", pill: "border-sem-ok/25 bg-sem-ok/10 text-sem-ok", label: "All stages clear" };

  const handlePrimaryAction = () => {
    setViewMode("pipeline");
    if (simState === "healthy" || simState === "resolved") {
      setSimState("stuck");
      setSelectedIdx(stuckIdx);
    } else if (simState === "stuck") {
      setSimState("tracing");
      setSelectedIdx(stuckIdx);
    } else {
      setSimState("resolved");
      setSelectedIdx(stuckIdx);
    }
  };

  const handleReset = () => {
    setSimState("healthy");
    setSelectedIdx(2);
  };

  const detailCopy =
    isStuckHere && simState === "stuck"
      ? currentStage.incidentCause
      : isStuckHere && simState === "tracing"
      ? currentStage.resolutionStep
      : simState === "resolved" && selectedIdx === stuckIdx
      ? "Stage 03 cleared and message replay confirmed. Downstream fulfillment resumed normally."
      : currentStage.normalNote;

  const correlationId = `CORR-48291-0${selectedIdx + 1}`;
  const stageStateLabel =
    simState === "stuck" && selectedIdx === stuckIdx
      ? "HOLD_ERR"
      : simState === "tracing" && selectedIdx === stuckIdx
      ? "TRACING"
      : simState === "resolved" && selectedIdx === stuckIdx
      ? "REPLAYED"
      : (simState === "stuck" || simState === "tracing") && selectedIdx > stuckIdx
      ? "WAITING"
      : "OK_ACK";

  const stageStateColor =
    stageStateLabel === "HOLD_ERR"
      ? "text-sem-err"
      : stageStateLabel === "TRACING"
      ? "text-sem-warn"
      : stageStateLabel === "WAITING"
      ? "text-txt-muted"
      : "text-sem-ok";

  return (
    <div id="pipeline-demo" className="studio-frame scroll-mt-24">
      <div className="studio-top-sheen" aria-hidden="true" />

      {/* Top Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-base-deep/90 px-4 sm:px-5 min-h-[44px] py-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.09]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.09]" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/[0.09]" />
          </div>
          <span className="font-mono text-xs text-txt-primary truncate">
            HPI Galaxy · Order Trace
          </span>
          <span className="hidden md:inline meta-mono">ORD_48291</span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden sm:inline meta-mono">
            IST {clocks.ist} · EST {clocks.est}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] leading-4 whitespace-nowrap tabular-nums ${statusTone.pill}`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${statusTone.dot}`} aria-hidden="true" />
            <span className="sm:hidden">
              {simState === "stuck"
                ? "Blocked"
                : simState === "tracing"
                ? "Tracing"
                : simState === "resolved"
                ? "Recovered"
                : "Clear"}
            </span>
            <span className="hidden sm:inline">{statusTone.label}</span>
          </span>
        </div>
      </div>

      {/* Main Studio Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:col-span-2 flex-col justify-between border-r border-line bg-base-deep/50 p-3">
          <div className="flex flex-col gap-1">
            <p className="px-2.5 pt-1 pb-2 font-mono text-[11px] text-txt-muted">
              Workspace
            </p>
            {SIDEBAR_TABS.map((item) => {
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
                      : "text-txt-muted hover:text-txt-primary"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="studio-sidebar-pill"
                      transition={{ duration: prefersReducedMotion ? 0.01 : 0.24, ease: BASE_EASE }}
                      className="absolute inset-0 rounded-md bg-base-raised border border-line"
                      aria-hidden="true"
                    />
                  )}
                  <Icon size={15} weight="regular" className="relative z-10" aria-hidden="true" />
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="rounded-lg border border-line bg-base-card p-3">
            <p className="font-mono text-[11px] text-txt-muted">Model note</p>
            <p className="text-[11px] leading-4 text-txt-secondary mt-1">
              Simulated OMS incident flow with zero internal data.
            </p>
          </div>
        </aside>

        {/* Mobile Scrollable Tab Strip */}
        <div className="flex lg:hidden items-center gap-1 overflow-x-auto no-scrollbar border-b border-line bg-base-deep/70 px-3 py-2">
          {SIDEBAR_TABS.map((item) => {
            const active = viewMode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setViewMode(item.id)}
                className={`relative shrink-0 whitespace-nowrap rounded-md px-3 h-9 text-xs font-medium transition-colors duration-150 ${
                  active ? "text-txt-primary" : "text-txt-muted"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="studio-mobile-pill"
                    transition={{ duration: prefersReducedMotion ? 0.01 : 0.22, ease: BASE_EASE }}
                    className="absolute inset-0 rounded-md bg-base-raised border border-line"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Center + Right Split */}
        <div className="lg:col-span-10 flex flex-col">
          <AnimatePresence mode="wait">
            {viewMode === "pipeline" && (
              <motion.div
                key="pipeline-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14, ease: BASE_EASE }}
                className="grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Center Stage Canvas */}
                <div className="lg:col-span-8 flex flex-col justify-between">
                  {/* DESKTOP: Precision horizontal circuit rail */}
                  <div className="hidden md:flex flex-col justify-center px-8 py-10">
                    <div className="relative flex items-center justify-between gap-2">
                      {/* Base hairline track */}
                      <div
                        className="absolute left-6 right-6 top-6 h-px bg-line-strong overflow-hidden"
                        aria-hidden="true"
                      >
                        {!prefersReducedMotion && simState !== "stuck" && (
                          <div
                            className={`h-full w-20 bg-gradient-to-r from-transparent ${
                              simState === "tracing"
                                ? "via-sem-warn"
                                : simState === "resolved"
                                ? "via-sem-ok"
                                : "via-accent-soft"
                            } to-transparent`}
                            style={{
                              animation: "packetSlide 2.8s cubic-bezier(0.22, 1, 0.36, 1) infinite",
                            }}
                          />
                        )}
                      </div>

                      {ORDER_STAGES.map((stage, idx) => {
                        const isSelected = idx === selectedIdx;
                        const isBlocked = simState === "stuck" && idx === stuckIdx;
                        const isTracing = simState === "tracing" && idx === stuckIdx;
                        const isCleared = simState === "resolved" && idx === stuckIdx;
                        const isWait =
                          (simState === "stuck" || simState === "tracing") && idx > stuckIdx;

                        let boxCls =
                          "border-line-strong bg-base-card text-txt-secondary hover:border-line-bright";
                        let capCls = "text-txt-muted";
                        let capText = "Clear";

                        if (isBlocked) {
                          boxCls = "border-sem-err bg-sem-err/15 text-sem-err";
                          capCls = "text-sem-err";
                          capText = "Blocked";
                        } else if (isTracing) {
                          boxCls = "border-sem-warn bg-sem-warn/15 text-sem-warn";
                          capCls = "text-sem-warn";
                          capText = "Tracing";
                        } else if (isCleared) {
                          boxCls = "border-sem-ok bg-sem-ok/15 text-sem-ok";
                          capCls = "text-sem-ok";
                          capText = "Cleared";
                        } else if (isWait) {
                          boxCls = "border-line bg-base-deep text-txt-muted opacity-50";
                          capText = "Waiting";
                        } else if (isSelected) {
                          boxCls = "border-accent-soft bg-accent-muted text-txt-primary";
                          capCls = "text-accent-soft";
                          capText = "Inspect";
                        }

                        return (
                          <button
                            key={stage.id}
                            type="button"
                            onClick={() => setSelectedIdx(idx)}
                            className="relative z-10 flex flex-col items-center gap-2.5 group focus:outline-none"
                          >
                            <span
                              className={`flex h-12 w-12 items-center justify-center rounded-xl border font-mono text-xs tabular-nums transition-[background-color,border-color,color,transform] duration-150 ease-base group-active:scale-[0.95] ${boxCls}`}
                            >
                              0{idx + 1}
                            </span>
                            <span className="text-center">
                              <span className="block text-xs font-medium text-txt-primary">
                                {SHORT_LABEL[stage.id] ?? stage.label}
                              </span>
                              <span className={`block font-mono text-[11px] mt-0.5 ${capCls}`}>
                                {capText}
                              </span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* MOBILE: Clean thumb-friendly vertical stepper timeline */}
                  <div className="md:hidden px-4 py-4">
                    <div className="relative flex flex-col gap-2">
                      <div
                        className="absolute left-[19px] top-6 bottom-6 w-px bg-line-strong"
                        aria-hidden="true"
                      />
                      {ORDER_STAGES.map((stage, idx) => {
                        const isSelected = idx === selectedIdx;
                        const isBlocked = simState === "stuck" && idx === stuckIdx;
                        const isTracing = simState === "tracing" && idx === stuckIdx;
                        const isCleared = simState === "resolved" && idx === stuckIdx;
                        const isWait =
                          (simState === "stuck" || simState === "tracing") && idx > stuckIdx;

                        const badge = isBlocked
                          ? { text: "Blocked", cls: "text-sem-err bg-sem-err/10 border-sem-err/25" }
                          : isTracing
                          ? { text: "Tracing", cls: "text-sem-warn bg-sem-warn/10 border-sem-warn/25" }
                          : isCleared
                          ? { text: "Cleared", cls: "text-sem-ok bg-sem-ok/10 border-sem-ok/25" }
                          : isWait
                          ? { text: "Waiting", cls: "text-txt-muted bg-base-deep border-line" }
                          : { text: "Clear", cls: "text-sem-ok bg-sem-ok/10 border-sem-ok/20" };

                        return (
                          <div key={stage.id} className="relative z-10">
                            <button
                              type="button"
                              onClick={() => setSelectedIdx(idx)}
                              className={`w-full flex items-center gap-3 rounded-xl border p-3 text-left transition-colors duration-150 ${
                                isSelected
                                  ? "border-line-bright bg-base-card"
                                  : "border-transparent hover:bg-base-card/60"
                              }`}
                            >
                              <span
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border font-mono text-xs tabular-nums ${
                                  isBlocked
                                    ? "border-sem-err bg-sem-err/15 text-sem-err"
                                    : isTracing
                                    ? "border-sem-warn bg-sem-warn/15 text-sem-warn"
                                    : isCleared
                                    ? "border-sem-ok bg-sem-ok/15 text-sem-ok"
                                    : isSelected
                                    ? "border-accent-soft bg-accent-muted text-txt-primary"
                                    : "border-line-strong bg-base-deep text-txt-secondary"
                                }`}
                              >
                                0{idx + 1}
                              </span>
                              <span className="flex-1 min-w-0">
                                <span className="block text-sm font-medium text-txt-primary truncate">
                                  {stage.label}
                                </span>
                                <span className="block font-mono text-[11px] text-txt-muted truncate">
                                  {stage.system}
                                </span>
                              </span>
                              <span
                                className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[10px] ${badge.cls}`}
                              >
                                {badge.text}
                              </span>
                            </button>

                            {isSelected && (
                              <div className="ml-12 mt-1 mb-2 rounded-lg border border-line bg-base-deep px-3.5 py-2.5">
                                <p className="text-xs leading-5 text-txt-secondary">
                                  {detailCopy}
                                </p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Action Toolbar */}
                  <div className="border-t border-line bg-base-deep/50 px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-xs text-txt-muted hidden sm:block">
                      {simState === "healthy"
                        ? "Click any node to inspect, or trigger a sample incident."
                        : simState === "stuck"
                        ? "Order halted waiting for SAP callback. Trace to locate fix."
                        : simState === "tracing"
                        ? "Correlation ID isolated. Replay message to restore flow."
                        : "Pipeline recovered cleanly. Run again or reset."}
                    </p>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={handlePrimaryAction}
                        className={
                          simState === "stuck"
                            ? "inline-flex items-center justify-center gap-1.5 rounded-lg bg-sem-warn px-4 h-10 sm:h-9 text-xs font-medium text-[#181204] transition-opacity hover:opacity-90 active:scale-[0.98]"
                            : simState === "tracing"
                            ? "inline-flex items-center justify-center gap-1.5 rounded-lg bg-sem-ok px-4 h-10 sm:h-9 text-xs font-medium text-[#04180F] transition-opacity hover:opacity-90 active:scale-[0.98]"
                            : "btn-primary-sm h-10 sm:h-9 px-4 rounded-lg"
                        }
                      >
                        {simState === "healthy" || simState === "resolved" ? (
                          <>
                            <Warning size={14} weight="regular" aria-hidden="true" />
                            Simulate incident
                          </>
                        ) : simState === "stuck" ? (
                          <>
                            <MagnifyingGlass size={14} weight="regular" aria-hidden="true" />
                            Trace root cause
                          </>
                        ) : (
                          <>
                            <Wrench size={14} weight="regular" aria-hidden="true" />
                            Resolve and replay
                          </>
                        )}
                      </button>

                      {simState !== "healthy" && (
                        <button
                          type="button"
                          onClick={handleReset}
                          className="btn-secondary-sm h-10 sm:h-9 px-3 rounded-lg"
                          aria-label="Reset simulation"
                        >
                          <ArrowCounterClockwise size={14} weight="regular" aria-hidden="true" />
                          Reset
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Desktop Right Telemetry Inspector */}
                <div className="hidden lg:flex lg:col-span-4 border-l border-line bg-base-deep/40 p-5 flex-col justify-between gap-5">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${simState}-${selectedIdx}`}
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
                      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.16, ease: BASE_EASE }}
                      className="flex flex-col gap-4"
                    >
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-line">
                        <span className="font-mono text-[11px] text-txt-muted">Inspector</span>
                        <span className={`font-mono text-[11px] font-medium ${stageStateColor}`}>
                          {stageStateLabel}
                        </span>
                      </div>

                      <div>
                        <p className="text-sm font-medium text-txt-primary">
                          0{selectedIdx + 1} · {currentStage.label}
                        </p>
                        <p className="text-xs leading-5 text-txt-secondary mt-1.5">
                          {detailCopy}
                        </p>
                      </div>

                      <div className="rounded-lg border border-line bg-base-card p-3 flex flex-col gap-2 font-mono text-[11px] tabular-nums">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-txt-muted">System</span>
                          <span className="text-txt-primary truncate">{currentStage.system}</span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-txt-muted">Corr ID</span>
                          <span className="text-txt-secondary">{correlationId}</span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-txt-muted">Shift</span>
                          <span className="text-txt-secondary">US business hours</span>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  <p className="font-mono text-[11px] text-txt-muted">
                    IBM Sterling OMS · illustrative flow
                  </p>
                </div>
              </motion.div>
            )}

            {viewMode === "query" && (
              <motion.div
                key="query-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14, ease: BASE_EASE }}
                className="p-5 sm:p-7 font-mono text-xs leading-6 overflow-x-auto bg-base-deep/50"
              >
                <p className="text-txt-muted mb-3">
                  -- Sample IBM DB2 stuck-order diagnostic query
                </p>
                <pre className="text-txt-primary tabular-nums">
                  <code>{`SELECT ORDER_NO, STATUS, HOLD_FLAG, MODIFYTS
FROM YFS_ORDER_HEADER
WHERE STATUS IN ('1500', '3200')
  AND HOLD_FLAG = 'Y'
ORDER BY MODIFYTS ASC;`}</code>
                </pre>
                <div className="mt-5 pt-3 border-t border-line flex flex-wrap items-center justify-between gap-2 text-sem-ok">
                  <span className="inline-flex items-center gap-1.5">
                    <Check size={13} weight="regular" aria-hidden="true" />
                    2 sample rows returned · ORD_48291 flagged for SAP replay
                  </span>
                  <span className="text-txt-muted">18ms simulated</span>
                </div>
              </motion.div>
            )}

            {viewMode === "auth" && (
              <motion.div
                key="auth-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14, ease: BASE_EASE }}
                className="p-5 sm:p-7 font-mono text-xs leading-6 bg-base-deep/50"
              >
                <p className="text-txt-muted mb-3">
                  # Spring Security JWT gate check (sample verification)
                </p>
                <div className="flex flex-col gap-2.5 tabular-nums">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2">
                    <span className="text-txt-secondary">GET /api/tenders/active [no token]</span>
                    <span className="text-sem-err">401 Unauthorized</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2">
                    <span className="text-txt-secondary">GET /api/tenders/active [expired jwt]</span>
                    <span className="text-sem-warn">403 Forbidden</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-txt-primary">GET /api/tenders/active [ROLE_BIDDER]</span>
                    <span className="text-sem-ok">200 OK · 9ms</span>
                  </div>
                </div>
              </motion.div>
            )}

            {viewMode === "shift" && (
              <motion.div
                key="shift-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14, ease: BASE_EASE }}
                className="p-5 sm:p-7 grid grid-cols-1 sm:grid-cols-3 gap-4 bg-base-deep/50"
              >
                <div className="rounded-xl border border-line bg-base-card p-4">
                  <p className="meta-mono">Local time (IST)</p>
                  <p className="text-2xl font-medium text-txt-primary tabular-nums mt-1.5">
                    {clocks.ist}
                  </p>
                  <p className="text-xs text-txt-muted mt-1">Bengaluru, India</p>
                </div>
                <div className="rounded-xl border border-line bg-base-card p-4">
                  <p className="meta-mono">Client time (EST)</p>
                  <p className="text-2xl font-medium text-txt-primary tabular-nums mt-1.5">
                    {clocks.est}
                  </p>
                  <p className="text-xs text-txt-muted mt-1">US business hours</p>
                </div>
                <div className="rounded-xl border border-line bg-base-card p-4">
                  <p className="meta-mono">Engagement</p>
                  <p className="text-sm font-medium text-sem-ok mt-2">
                    Available for projects
                  </p>
                  <p className="text-xs text-txt-muted mt-1">
                    Freelance, collaborations & backend roles
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Integrated 4-column proof strip inside the same frame */}
          <div className="border-t border-line bg-base-card/60 grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-line">
            <div className="p-4 sm:px-6 sm:py-5">
              <div className="text-xl sm:text-2xl font-semibold text-txt-primary tabular-nums tracking-[-0.02em]">
                30%
              </div>
              <div className="text-xs text-txt-muted mt-1">
                Fewer unauthorized logins
              </div>
            </div>
            <div className="p-4 sm:px-6 sm:py-5">
              <div className="text-xl sm:text-2xl font-semibold text-txt-primary tabular-nums tracking-[-0.02em]">
                500+
              </div>
              <div className="text-xs text-txt-muted mt-1">
                Users planned at KSCST
              </div>
            </div>
            <div className="p-4 sm:px-6 sm:py-5">
              <div className="text-xl sm:text-2xl font-semibold text-txt-primary tabular-nums tracking-[-0.02em]">
                90+
              </div>
              <div className="text-xs text-txt-muted mt-1">
                Lighthouse performance score
              </div>
            </div>
            <div className="p-4 sm:px-6 sm:py-5">
              <div className="text-xl sm:text-2xl font-semibold text-txt-primary tabular-nums tracking-[-0.02em]">
                2026
              </div>
              <div className="text-xs text-accent-soft mt-1">
                2x Anthropic Claude certified
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
