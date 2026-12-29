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

const STAGES_PLAIN: Record<string, { short: string; title: string; system: string }> = {
  created: { short: "Intake", title: "Order received", system: "Storefront API" },
  inventory: { short: "Stock", title: "Stock reserved", system: "IBM Sterling OMS" },
  sap: { short: "SAP", title: "SAP handoff", system: "OMS to SAP" },
  fulfillment: { short: "Ship", title: "Fulfillment release", system: "Warehouse" },
  settled: { short: "Closed", title: "Order closed", system: "Audit log" },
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
    short: activeStage.code,
    title: activeStage.label,
    system: activeStage.system,
  };
  const isAlertTarget =
    simState !== "healthy" && simState !== "resolved" && selectedIndex === stuckIndex;

  const plateStatus = {
    healthy: { label: "All stages clear", dot: "bg-signal-ok", ink: "text-signal-ok" },
    stuck: { label: "Stuck at step 0" + (stuckIndex + 1), dot: "bg-signal", ink: "text-signal" },
    tracing: { label: "Tracing cause", dot: "bg-signal-warn", ink: "text-signal-warn" },
    resolved: { label: "Recovered", dot: "bg-signal-ok", ink: "text-signal-ok" },
  }[simState];

  return (
    <div
      id="pipeline-demo"
      className="rounded-2xl border border-ink-ruleStrong bg-paper-bright overflow-hidden"
    >
      {/* Plate Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 rule-b">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[12px] text-ink-muted tabular-nums">
              Fig. 01
            </span>
            <span className="text-[14px] font-medium text-ink">
              Order routing schematic
            </span>
          </div>
          <p className="text-[13px] text-ink-muted mt-0.5">
            Interactive model of IBM Sterling OMS incident recovery
          </p>
        </div>

        <div className="flex items-center gap-4">
          <span className="meta-label hidden sm:inline">
            {times ? `IST ${times.ist} · EST ${times.est}` : "IST · EST"}
          </span>
          <span className="inline-flex items-center gap-2 text-[13px] font-medium">
            <span className={`h-2 w-2 rounded-full ${plateStatus.dot}`} aria-hidden="true" />
            <span className={plateStatus.ink}>{plateStatus.label}</span>
          </span>
        </div>
      </div>

      {/* Physical Braun-inspired Schematic Track */}
      <div className="px-6 py-8 sm:py-10 bg-paper-bright">
        <div className="grid grid-cols-5 gap-2 sm:gap-3 relative">
          {/* Continuous horizontal machined rail */}
          <div
            className="pointer-events-none absolute top-[26px] left-[10%] right-[10%] h-[2px] bg-ink-rule"
            aria-hidden="true"
          />

          {ORDER_STAGES.map((stage, idx) => {
            const plain = STAGES_PLAIN[stage.id] ?? {
              short: stage.code,
              title: stage.label,
              system: stage.system,
            };
            const isSelected = idx === selectedIndex;
            const isAlert =
              (simState === "stuck" || simState === "tracing") && idx === stuckIndex;
            const isWaiting =
              (simState === "stuck" || simState === "tracing") && idx > stuckIndex;
            const isFixed = simState === "resolved" && idx === stuckIndex;

            const pinClass = isAlert
              ? simState === "tracing"
                ? "bg-signal-warn border-signal-warn text-paper-bright"
                : "bg-signal border-signal text-paper-bright"
              : isWaiting
                ? "bg-paper-subtle border-ink-ruleStrong text-ink-muted"
                : isFixed
                  ? "bg-signal-ok border-signal-ok text-paper-bright"
                  : isSelected
                    ? "bg-ink border-ink text-paper-bright"
                    : "bg-paper-bright border-ink-ruleStrong text-ink";

            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-pressed={isSelected}
                className="group relative z-10 flex flex-col items-center text-center focus-visible:outline-none"
              >
                {/* Physical machined switch node */}
                <span
                  className={`h-[52px] w-[52px] rounded-xl border flex items-center justify-center font-mono text-[13px] font-medium tabular-nums transition-[transform,background-color,border-color] duration-150 group-hover:-translate-y-0.5 ${pinClass} ${
                    isSelected ? "ring-2 ring-ink/15 ring-offset-2 ring-offset-paper-bright" : ""
                  }`}
                >
                  {stage.code}
                </span>

                <span
                  className={`mt-3 text-[13px] font-medium leading-[18px] ${
                    isWaiting ? "text-ink-muted" : "text-ink"
                  }`}
                >
                  {plain.short}
                </span>
                <span className="meta-label hidden sm:block mt-0.5">
                  {isAlert
                    ? simState === "tracing"
                      ? "Tracing"
                      : "Blocked"
                    : isWaiting
                      ? "Waiting"
                      : isFixed
                        ? "Cleared"
                        : "Clear"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Readout & Controls Strip */}
      <div className="rule-t bg-paper-subtle/60 px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 meta-label mb-1">
            <span>
              {isAlertTarget && simState === "stuck"
                ? "Incident detected"
                : isAlertTarget && simState === "tracing"
                  ? "Resolution step"
                  : simState === "resolved"
                    ? "Outcome"
                    : `Stage ${activeStage.code} · ${activePlain.system}`}
            </span>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeStage.id}-${simState}`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 3 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
              transition={{ duration: 0.16, ease: BASE_EASE }}
            >
              <div className="text-[15px] font-medium text-ink">{activePlain.title}</div>
              {isAlertTarget && simState === "stuck" && (
                <p className="text-[13px] leading-[20px] text-signal mt-0.5">
                  {activeStage.incidentTitle}. {activeStage.incidentCause}
                </p>
              )}
              {isAlertTarget && simState === "tracing" && (
                <p className="text-[13px] leading-[20px] text-ink-secondary mt-0.5">
                  {activeStage.resolutionStep}
                </p>
              )}
              {!isAlertTarget && simState !== "resolved" && (
                <p className="text-[13px] leading-[20px] text-ink-secondary mt-0.5">
                  {activeStage.normalNote}
                </p>
              )}
              {simState === "resolved" && (
                <p className="text-[13px] leading-[20px] text-signal-ok mt-0.5">
                  Stage 0{stuckIndex + 1} cleared and downstream order flow resumed
                </p>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {simState === "healthy" && (
            <button
              type="button"
              onClick={() => {
                const target = selectedIndex === 4 ? 2 : selectedIndex;
                setStuckIndex(target);
                setSelectedIndex(target);
                setSimState("stuck");
              }}
              className="btn-ink-sm h-9 px-4"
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
              className="btn-ink-sm h-9 px-4 bg-signal hover:bg-signal-hover"
            >
              <MagnifyingGlass size={14} weight="regular" aria-hidden="true" />
              Trace root cause
            </button>
          )}
          {simState === "tracing" && (
            <button
              type="button"
              onClick={() => setSimState("resolved")}
              className="btn-ink-sm h-9 px-4 bg-signal-ok hover:opacity-90"
            >
              <Wrench size={14} weight="regular" aria-hidden="true" />
              Apply fix and resume
            </button>
          )}
          {simState === "resolved" && (
            <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-signal-ok mr-1">
              <Check size={14} weight="regular" aria-hidden="true" />
              Recovered
            </span>
          )}
          {simState !== "healthy" && (
            <button
              type="button"
              onClick={() => setSimState("healthy")}
              className="btn-paper-sm h-9 px-3"
            >
              <ArrowCounterClockwise size={14} weight="regular" aria-hidden="true" />
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
