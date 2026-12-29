"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowCounterClockwise,
  Check,
  MagnifyingGlass,
  Warning,
  Wrench,
} from "@phosphor-icons/react";
import { ORDER_STAGES } from "@/lib/portfolio-data";
import { BASE_EASE, usePrefersReducedMotion } from "./MotionPrimitives";

type SimState = "healthy" | "stuck" | "tracing" | "resolved";

const STAGES_PLAIN: Record<string, { title: string; system: string }> = {
  created: { title: "Order received", system: "Storefront API" },
  inventory: { title: "Stock reserved", system: "IBM Sterling OMS" },
  sap: { title: "SAP handoff", system: "OMS to SAP" },
  fulfillment: { title: "Fulfillment release", system: "Warehouse" },
  settled: { title: "Order closed", system: "Audit log" },
};

interface OrderPipelineDemoProps {
  externalTriggerCount: number;
}

export function OrderPipelineDemo({ externalTriggerCount }: OrderPipelineDemoProps) {
  const [simState, setSimState] = useState<SimState>("healthy");
  const [stuckIndex, setStuckIndex] = useState<number>(2);
  const [selectedIndex, setSelectedIndex] = useState<number>(2);
  const [times, setTimes] = useState<{ ist: string; est: string } | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const updateTimes = () => {
      const now = new Date();
      const fmt = (tz: string) =>
        new Intl.DateTimeFormat("en-GB", {
          timeZone: tz,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(now);
      setTimes({ ist: fmt("Asia/Kolkata"), est: fmt("America/New_York") });
    };
    updateTimes();
    const timer = window.setInterval(updateTimes, 30000);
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
  const activePlain = STAGES_PLAIN[activeStage.id] ?? {
    title: activeStage.label,
    system: activeStage.system,
  };
  const isAlertTarget =
    simState !== "healthy" && simState !== "resolved" && selectedIndex === stuckIndex;

  const statusText = {
    healthy: { label: "Healthy", dot: "bg-status-ok", text: "text-status-ok" },
    stuck: { label: "Stuck", dot: "bg-status-err", text: "text-status-err" },
    tracing: { label: "Investigating", dot: "bg-status-warn", text: "text-status-warn" },
    resolved: { label: "Recovered", dot: "bg-status-ok", text: "text-status-ok" },
  }[simState];

  return (
    <div id="pipeline-demo" className="panel overflow-hidden">
      {/* Window header — clean like Linear or Stripe internal tooling */}
      <div className="flex items-center justify-between gap-4 border-b border-line bg-surface px-5 py-3.5">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[14px] font-medium text-ink-primary truncate">
              Order lifecycle inspector
            </span>
            <span className="meta hidden sm:inline">Sample ORD-48291</span>
          </div>
          <p className="text-[12px] leading-[16px] text-ink-muted mt-0.5">
            Simulate how a stuck enterprise order is traced and cleared
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className={`h-2 w-2 rounded-full ${statusText.dot}`} aria-hidden="true" />
          <span className={`text-[12px] font-mono ${statusText.text}`}>
            {statusText.label}
          </span>
        </div>
      </div>

      {/* Stage rows — uniform height, hairline dividers, right-aligned status column */}
      <div className="divide-y divide-line">
        {ORDER_STAGES.map((stage, idx) => {
          const plain = STAGES_PLAIN[stage.id] ?? { title: stage.label, system: stage.system };
          const isSelected = idx === selectedIndex;
          const isAlert =
            (simState === "stuck" || simState === "tracing") && idx === stuckIndex;
          const isWaiting =
            (simState === "stuck" || simState === "tracing") && idx > stuckIndex;
          const isFixed = simState === "resolved" && idx === stuckIndex;

          const rowStatus = isAlert
            ? simState === "tracing"
              ? { label: "Tracing", color: "text-status-warn", dot: "bg-status-warn" }
              : { label: "Stuck", color: "text-status-err", dot: "bg-status-err" }
            : isWaiting
              ? { label: "Waiting", color: "text-ink-muted", dot: "bg-ink-muted/40" }
              : isFixed
                ? { label: "Cleared", color: "text-status-ok", dot: "bg-status-ok" }
                : { label: "OK", color: "text-ink-secondary", dot: "bg-status-ok" };

          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-pressed={isSelected}
              className={`w-full h-12 px-5 flex items-center justify-between gap-4 text-left transition-colors duration-150 ${
                isSelected ? "bg-raised" : "hover:bg-raised/60"
              }`}
              style={
                isSelected
                  ? { boxShadow: "inset 0 1px 0 rgba(255,255,255,0.06)" }
                  : undefined
              }
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="meta w-6 shrink-0">{stage.code}</span>
                <span
                  className={`text-[14px] truncate ${
                    isWaiting
                      ? "text-ink-muted"
                      : isSelected
                        ? "text-ink-primary font-medium"
                        : "text-ink-primary"
                  }`}
                >
                  {plain.title}
                </span>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span className="meta hidden sm:inline whitespace-nowrap">
                  {plain.system}
                </span>
                <span className="inline-flex items-center justify-end gap-1.5 w-20 font-mono text-[12px] tabular-nums">
                  <span className={`h-1.5 w-1.5 rounded-full ${rowStatus.dot}`} aria-hidden="true" />
                  <span className={rowStatus.color}>{rowStatus.label}</span>
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected stage readout */}
      <div className="border-t border-line bg-canvas px-5 py-4">
        <div className="flex items-center justify-between gap-3 mb-2">
          <span className="meta">
            {isAlertTarget && simState === "stuck"
              ? "What happened"
              : isAlertTarget && simState === "tracing"
                ? "Resolution step"
                : simState === "resolved"
                  ? "Outcome"
                  : `Step ${activeStage.code} · ${activePlain.system}`}
          </span>
          <span className="meta">
            {times ? `IST ${times.ist} · EST ${times.est}` : "IST · EST"}
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeStage.id}-${simState}`}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: BASE_EASE }}
            className="min-h-[44px]"
          >
            {isAlertTarget && simState === "stuck" && (
              <p className="body-sm text-ink-primary">
                {activeStage.incidentTitle}. {activeStage.incidentCause}
              </p>
            )}
            {isAlertTarget && simState === "tracing" && (
              <p className="body-sm text-ink-primary">{activeStage.resolutionStep}</p>
            )}
            {!isAlertTarget && simState !== "resolved" && (
              <p className="body-sm text-ink-secondary">{activeStage.normalNote}</p>
            )}
            {simState === "resolved" && (
              <p className="body-sm text-ink-primary">
                Stage {`0${stuckIndex + 1}`} cleared and downstream processing resumed normally
              </p>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Action row + quiet step counter */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {simState === "healthy" && (
              <button
                type="button"
                onClick={() => {
                  const target = selectedIndex === 4 ? 2 : selectedIndex;
                  setStuckIndex(target);
                  setSelectedIndex(target);
                  setSimState("stuck");
                }}
                className="btn-sm"
              >
                <Warning size={14} weight="regular" aria-hidden="true" />
                Simulate stuck order
              </button>
            )}
            {simState === "stuck" && (
              <button
                type="button"
                onClick={() => {
                  setSelectedIndex(stuckIndex);
                  setSimState("tracing");
                }}
                className="btn-primary h-8 px-3 text-[13px] rounded-md"
              >
                <MagnifyingGlass size={14} weight="regular" aria-hidden="true" />
                Investigate cause
              </button>
            )}
            {simState === "tracing" && (
              <button
                type="button"
                onClick={() => setSimState("resolved")}
                className="btn-primary h-8 px-3 text-[13px] rounded-md"
              >
                <Wrench size={14} weight="regular" aria-hidden="true" />
                Apply fix and resume
              </button>
            )}
            {simState === "resolved" && (
              <span className="inline-flex items-center gap-1.5 text-[13px] text-status-ok">
                <Check size={14} weight="regular" aria-hidden="true" />
                Recovered
              </span>
            )}
            {simState !== "healthy" && (
              <button
                type="button"
                onClick={() => setSimState("healthy")}
                className="btn-sm text-ink-secondary"
              >
                <ArrowCounterClockwise size={14} weight="regular" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>

          <span className="meta">
            {simState === "healthy"
              ? "Step 0 of 3"
              : simState === "stuck"
                ? "Step 1 of 3"
                : simState === "tracing"
                  ? "Step 2 of 3"
                  : "Step 3 of 3"}
          </span>
        </div>
      </div>

      <div className="border-t border-line bg-surface px-5 py-2.5">
        <p className="text-[12px] leading-[16px] text-ink-muted">
          Simulated workflow based on Sterling OMS support tasks, no confidential data shown
        </p>
      </div>
    </div>
  );
}
