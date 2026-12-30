"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, X } from "@phosphor-icons/react";
import { PROJECTS, type ProjectItem } from "@/lib/portfolio-data";
import { BASE_EASE, RevealSection, usePrefersReducedMotion } from "./MotionPrimitives";

interface WorkSectionProps {
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem | null) => void;
}

const FILTERS = [
  { id: "all", label: "All" },
  { id: "oms", label: "OMS" },
  { id: "fullstack", label: "Full stack" },
  { id: "security", label: "Security" },
  { id: "perf", label: "Performance" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

const PROJECT_CATEGORY: Record<string, FilterId> = {
  "hpi-galaxy-oms": "oms",
  "rural-vocational-platform": "fullstack",
  "tender-booking-system": "security",
  alumninexus: "perf",
};

function JwtGateMiniWidget() {
  const [tokenMode, setTokenMode] = useState<"none" | "expired" | "valid">("valid");
  const resp =
    tokenMode === "none"
      ? { code: "401 Unauthorized", cls: "text-sem-err", note: "Missing Bearer header — request blocked before controller." }
      : tokenMode === "expired"
      ? { code: "403 Forbidden", cls: "text-sem-warn", note: "JWT signature expired — refresh required." }
      : { code: "200 OK · 9ms", cls: "text-sem-ok", note: "ROLE_BIDDER verified — active tenders returned." };

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
      className="rounded-xl border border-line bg-base-deep p-3.5 sm:p-4 font-mono text-[11px] flex flex-col gap-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-txt-muted">Try JWT gate</span>
        <div className="inline-flex rounded-md border border-line bg-base-card p-0.5 gap-0.5">
          {(
            [
              { id: "none", label: "No token" },
              { id: "expired", label: "Expired" },
              { id: "valid", label: "Bidder" },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setTokenMode(opt.id)}
              className={`rounded px-2.5 h-8 sm:h-7 text-[11px] transition-colors duration-150 ${
                tokenMode === opt.id
                  ? "bg-txt-primary text-base-deep font-medium"
                  : "text-txt-muted hover:text-txt-primary"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-2 border-t border-line flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-txt-secondary truncate">GET /api/tenders/active</span>
          <span className={`font-medium shrink-0 tabular-nums ${resp.cls}`}>{resp.code}</span>
        </div>
        <p className="font-sans text-[11px] text-txt-muted leading-4">{resp.note}</p>
      </div>
    </div>
  );
}

function QueryCompareMiniWidget() {
  const [mode, setMode] = useState<"n1" | "fetch">("fetch");
  const isFast = mode === "fetch";

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => e.stopPropagation()}
      className="rounded-xl border border-line bg-base-deep p-3.5 sm:p-4 font-mono text-[11px] flex flex-col gap-3"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-txt-muted">Hibernate query plan</span>
        <div className="inline-flex rounded-md border border-line bg-base-card p-0.5 gap-0.5">
          <button
            type="button"
            onClick={() => setMode("n1")}
            className={`rounded px-2.5 h-8 sm:h-7 text-[11px] transition-colors duration-150 ${
              !isFast
                ? "bg-sem-warn/20 text-sem-warn font-medium"
                : "text-txt-muted hover:text-txt-primary"
            }`}
          >
            Before (N+1)
          </button>
          <button
            type="button"
            onClick={() => setMode("fetch")}
            className={`rounded px-2.5 h-8 sm:h-7 text-[11px] transition-colors duration-150 ${
              isFast
                ? "bg-sem-ok/20 text-sem-ok font-medium"
                : "text-txt-muted hover:text-txt-primary"
            }`}
          >
            After (FETCH)
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-3">
          <span className="text-txt-secondary">SQL round trips</span>
          <span className={`font-medium tabular-nums ${isFast ? "text-sem-ok" : "text-sem-warn"}`}>
            {isFast ? "1 query · 14ms" : "41 queries · 186ms"}
          </span>
        </div>
        <div className="h-2 w-full rounded-full bg-txt-primary/10 overflow-hidden">
          <div
            className={`h-full rounded-full transition-[transform,background-color] duration-300 ease-base origin-left ${
              isFast ? "bg-sem-ok" : "bg-sem-warn"
            }`}
            style={{ transform: `scaleX(${isFast ? 0.08 : 1})` }}
          />
        </div>
      </div>
    </div>
  );
}

function ProjectPreviewVisual({ id }: { id: string }) {
  if (id === "hpi-galaxy-oms") {
    return (
      <div className="rounded-xl border border-line bg-base-deep p-3.5 sm:p-4 font-mono text-[11px] flex flex-col gap-3">
        <div className="flex items-center justify-between text-txt-muted">
          <span>order_lifecycle</span>
          <span className="text-sem-ok">US hours coverage</span>
        </div>
        <div className="grid grid-cols-5 gap-1.5 items-center">
          {["01", "02", "03", "04", "05"].map((n, i) => (
            <div key={n} className="flex flex-col items-center gap-1">
              <div
                className={`h-8 w-full rounded-lg border flex items-center justify-center tabular-nums ${
                  i === 2
                    ? "border-accent-soft/50 bg-accent-muted text-accent-soft"
                    : "border-line-strong bg-base-card text-txt-secondary"
                }`}
              >
                {n}
              </div>
              <span className="text-[10px] text-txt-muted hidden sm:block">
                {["Intake", "Stock", "SAP", "Fulfill", "Closed"][i]}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (id === "rural-vocational-platform") {
    return (
      <div className="rounded-xl border border-line bg-base-deep p-3.5 sm:p-4 font-mono text-[11px] flex flex-col gap-2.5">
        <div className="flex items-center justify-between text-txt-muted">
          <span>roles_rest_api</span>
          <span className="text-accent-soft">MongoDB</span>
        </div>
        <div className="flex flex-col gap-2">
          {[
            { label: "Admin", pct: "100%" },
            { label: "Trainer", pct: "78%" },
            { label: "Trainee", pct: "92%" },
          ].map((row) => (
            <div key={row.label} className="flex items-center gap-3">
              <span className="w-14 text-txt-secondary">{row.label}</span>
              <div className="flex-1 h-1.5 rounded-full bg-txt-primary/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-accent-soft/80"
                  style={{ width: row.pct }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (id === "tender-booking-system") {
    return <JwtGateMiniWidget />;
  }
  return <QueryCompareMiniWidget />;
}

export function WorkSection({ selectedProject, onSelectProject }: WorkSectionProps) {
  const [filter, setFilter] = useState<FilterId>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeArchStep, setActiveArchStep] = useState<number>(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    setActiveArchStep(0);
    if (!selectedProject) return;
    document.body.style.overflow = "hidden";
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onSelectProject(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [selectedProject, onSelectProject]);

  const visibleProjects = PROJECTS.filter(
    (p) => filter === "all" || PROJECT_CATEGORY[p.id] === filter
  );

  const handleCopySummary = async (project: ProjectItem) => {
    const text = `${project.title} (${project.period})\n${project.summary}\nStack: ${project.stack.join(", ")}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(project.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section id="work" className="scroll-mt-20 py-24 sm:py-32 px-4 sm:px-6 border-y border-line bg-[#eeece3]">
      <div className="mx-auto max-w-site">
        <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-prose">
            <p className="meta-mono mb-4 flex items-center gap-3"><span className="text-accent">01 /</span> Selected work</p>
            <h2 className="section-heading">
              Systems built and supported in practice
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex items-center gap-1 overflow-x-auto no-scrollbar rounded-lg border border-line bg-base-card p-1 self-start md:self-auto max-w-full"
          >
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`relative shrink-0 whitespace-nowrap rounded-md px-3 h-8 text-xs transition-colors duration-150 ${
                    active
                      ? "text-base-deep font-medium"
                      : "text-txt-muted hover:text-txt-primary"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ duration: prefersReducedMotion ? 0.01 : 0.28, ease: BASE_EASE }}
                      className="absolute inset-0 rounded-md bg-txt-primary"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </RevealSection>

        <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {visibleProjects.map((project, idx) => {
            const spanClass =
              visibleProjects.length === 1
                ? "lg:col-span-12"
                : idx === 0
                ? "lg:col-span-12"
                : idx === 3 && visibleProjects.length === 4
                ? "lg:col-span-7"
                : "lg:col-span-5";

            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                className={`group cursor-pointer text-left bento-card p-6 sm:p-8 flex flex-col justify-between gap-8 focus-visible:outline-accent-soft ${idx === 0 ? "min-h-[390px]" : "min-h-[330px]"} ${spanClass}`}
              >
                <div className="flex flex-col gap-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-2 meta-mono min-w-0">
                      <span>0{idx + 1}</span>
                      <span>·</span>
                      <span className="truncate">{project.organization}</span>
                    </div>
                    <ArrowUpRight
                      size={18}
                      weight="regular"
                      className="text-txt-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-txt-primary shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-[22px] font-medium tracking-[-0.02em] text-txt-primary">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-6 text-txt-secondary mt-1.5 max-w-[54ch]">
                      {project.subtitle}
                    </p>
                  </div>

                  <ProjectPreviewVisual id={project.id} />
                </div>

                <div className="pt-4 border-t border-line flex flex-wrap items-end justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span key={tech} className="tag-base">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm sm:text-base font-medium text-txt-primary tabular-nums">
                      {project.metricValue}
                    </div>
                    <div className="meta-mono text-[11px]">{project.metricLabel}</div>
                  </div>
                </div>
              </article>
            );
          })}
        </RevealSection>
      </div>

      {/* Slide-over case study drawer */}
      <AnimatePresence>
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: BASE_EASE }}
              onClick={() => onSelectProject(null)}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm"
              aria-hidden="true"
            />

            <motion.aside
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 28 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 28 }}
              transition={{ duration: 0.24, ease: BASE_EASE }}
              className="relative z-10 flex h-full w-full max-w-[600px] flex-col overflow-y-auto border-l border-line-strong bg-base-surface p-5 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 pb-6 border-b border-line">
                <div>
                  <p className="meta-mono mb-2">
                    {selectedProject.organization} · {selectedProject.period}
                  </p>
                  <h3 id="drawer-title" className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-txt-primary">
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-txt-muted mt-1">{selectedProject.role}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-line-strong bg-base-card text-txt-primary hover:bg-base-raised"
                  aria-label="Close case study"
                >
                  <X size={16} weight="regular" />
                </button>
              </div>

              <div className="flex-1 py-6 flex flex-col gap-7">
                <div className="rounded-xl border border-line bg-base-deep p-5 flex items-baseline justify-between gap-4">
                  <span className="meta-mono">{selectedProject.metricLabel}</span>
                  <span className="text-3xl font-semibold text-txt-primary tabular-nums">
                    {selectedProject.metricValue}
                  </span>
                </div>

                <div>
                  <h4 className="meta-mono mb-2">Problem</h4>
                  <p className="text-sm leading-6 text-txt-secondary">
                    {selectedProject.problem}
                  </p>
                </div>

                <div>
                  <h4 className="meta-mono mb-2">Approach</h4>
                  <p className="text-sm leading-6 text-txt-secondary">
                    {selectedProject.solution}
                  </p>
                </div>

                <div>
                  <h4 className="meta-mono mb-3">Architecture steps</h4>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {selectedProject.architecture.map((node, index) => (
                      <button
                        key={node.step}
                        type="button"
                        onClick={() => setActiveArchStep(index)}
                        className={`rounded-md border px-3 h-9 text-xs transition-colors duration-150 ${
                          activeArchStep === index
                            ? "border-txt-primary bg-txt-primary text-base-deep font-medium"
                            : "border-line-strong bg-base-deep text-txt-secondary hover:text-txt-primary"
                        }`}
                      >
                        <span className="font-mono text-[11px] mr-1.5 opacity-75">
                          0{index + 1}
                        </span>
                        {node.step}
                      </button>
                    ))}
                  </div>
                  <div className="rounded-lg border border-line bg-base-deep p-4">
                    <div className="text-sm font-medium text-txt-primary">
                      {selectedProject.architecture[activeArchStep]?.step}
                    </div>
                    <p className="text-sm leading-6 text-txt-secondary mt-1">
                      {selectedProject.architecture[activeArchStep]?.detail}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="meta-mono mb-3">Highlights</h4>
                  <ul className="flex flex-col gap-2">
                    {selectedProject.highlights.map((item) => (
                      <li key={item} className="text-sm leading-6 text-txt-secondary flex items-start gap-2.5">
                        <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-sem-ok shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="meta-mono mb-3">Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span key={tech} className="tag-base">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-xs leading-5 text-txt-muted">
                  {selectedProject.availabilityNote}
                </p>
              </div>

              <div className="pt-5 border-t border-line flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  onClick={() => onSelectProject(null)}
                  className="btn-primary-sm h-10 px-4"
                >
                  Discuss similar work
                </a>
                <button
                  type="button"
                  onClick={() => handleCopySummary(selectedProject)}
                  className="btn-secondary-sm h-10 px-3.5"
                >
                  {copiedId === selectedProject.id ? (
                    <>
                      <Check size={14} weight="regular" className="text-sem-ok" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={14} weight="regular" aria-hidden="true" />
                      Copy brief
                    </>
                  )}
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
