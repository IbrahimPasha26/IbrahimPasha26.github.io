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

function ProjectPreviewVisual({ id }: { id: string }) {
  if (id === "hpi-galaxy-oms") {
    return (
      <div className="rounded-lg border border-line bg-inkbg-deep p-4 font-mono text-[11px] flex flex-col gap-2">
        <div className="flex items-center justify-between text-txt-muted">
          <span>order_lifecycle</span>
          <span className="text-sem-ok">live flow</span>
        </div>
        <div className="grid grid-cols-5 gap-1.5 items-center pt-1">
          {["01", "02", "03", "04", "05"].map((n, i) => (
            <div key={n} className="flex flex-col items-center gap-1">
              <div
                className={`h-7 w-full rounded border flex items-center justify-center tabular-nums ${
                  i === 2
                    ? "border-cobalt-soft/50 bg-cobalt/15 text-cobalt-soft"
                    : "border-line-strong bg-inkbg-card text-txt-secondary"
                }`}
              >
                {n}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (id === "rural-vocational-platform") {
    return (
      <div className="rounded-lg border border-line bg-inkbg-deep p-4 font-mono text-[11px] flex flex-col gap-2">
        <div className="flex items-center justify-between text-txt-muted">
          <span>roles_api</span>
          <span className="text-cobalt-soft">REST · MongoDB</span>
        </div>
        <div className="flex flex-col gap-1.5 pt-1">
          {[
            { label: "Admin", pct: "100%" },
            { label: "Trainer", pct: "78%" },
            { label: "Trainee", pct: "92%" },
          ].map((row) => (
            <div key={row.label} className="flex items-center gap-2">
              <span className="w-14 text-txt-secondary">{row.label}</span>
              <div className="flex-1 h-1.5 rounded-full bg-white/5 overflow-hidden">
                <div
                  className="h-full rounded-full bg-cobalt-soft/80"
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
    return (
      <div className="rounded-lg border border-line bg-inkbg-deep p-4 font-mono text-[11px] flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <span className="text-txt-muted">jwt_filter</span>
          <span className="text-sem-ok">401 blocked</span>
        </div>
        <div className="flex items-center justify-between text-txt-secondary pt-1">
          <span>No token</span>
          <span className="text-sem-err">401</span>
        </div>
        <div className="flex items-center justify-between text-txt-primary">
          <span>ROLE_BIDDER</span>
          <span className="text-sem-ok">200</span>
        </div>
      </div>
    );
  }
  return (
    <div className="rounded-lg border border-line bg-inkbg-deep p-4 font-mono text-[11px] flex items-end justify-between gap-3">
      <div>
        <div className="text-txt-muted">query_latency</div>
        <div className="text-txt-primary mt-1 tabular-nums">186ms → 14ms</div>
      </div>
      <div className="flex items-end gap-1 h-10" aria-hidden="true">
        {[92, 68, 42, 26, 18].map((h, i) => (
          <span
            key={i}
            className={`w-2 rounded-[2px] ${i === 4 ? "bg-sem-ok" : "bg-white/15"}`}
            style={{ height: `${Math.round(h * 0.4)}px` }}
          />
        ))}
      </div>
    </div>
  );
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
    <section id="work" className="scroll-mt-20 py-20 sm:py-24 px-6 border-t border-line bg-inkbg">
      <div className="mx-auto max-w-site">
        <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-prose">
            <p className="meta-mono mb-3">Selected work</p>
            <h2 className="section-heading">
              Systems built and supported in practice
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex flex-wrap gap-1 rounded-lg border border-line bg-inkbg-card p-1 self-start md:self-auto"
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
                  className={`relative whitespace-nowrap rounded-md px-3 h-8 text-xs transition-colors duration-150 ${
                    active
                      ? "text-inkbg-deep font-medium"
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

        {/* Varied asymmetric grid (7/5 + 5/7) with embedded mini telemetry previews */}
        <RevealSection className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {visibleProjects.map((project, idx) => {
            const isWide =
              visibleProjects.length === 4 && (idx === 0 || idx === 3);
            const spanClass =
              visibleProjects.length === 1
                ? "lg:col-span-12"
                : isWide
                ? "lg:col-span-7"
                : "lg:col-span-5";

            return (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelectProject(project)}
                className={`group text-left surface-card p-6 flex flex-col justify-between gap-6 transition-[border-color,background-color] duration-200 hover:border-line-bright hover:bg-inkbg-raised/60 ${spanClass}`}
              >
                <div className="flex flex-col gap-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-2.5 meta-mono">
                      <span>0{idx + 1}</span>
                      <span>·</span>
                      <span>{project.organization}</span>
                    </div>
                    <ArrowUpRight
                      size={18}
                      weight="regular"
                      className="text-txt-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-txt-primary shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-txt-primary">
                      {project.title}
                    </h3>
                    <p className="text-sm leading-6 text-txt-secondary mt-2 max-w-[54ch]">
                      {project.subtitle}
                    </p>
                  </div>

                  <ProjectPreviewVisual id={project.id} />
                </div>

                <div className="pt-4 border-t border-line flex flex-wrap items-end justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span key={tech} className="tag-ink">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-base font-medium text-txt-primary tabular-nums">
                      {project.metricValue}
                    </div>
                    <div className="meta-mono">{project.metricLabel}</div>
                  </div>
                </div>
              </button>
            );
          })}
        </RevealSection>
      </div>

      {/* Dark ink slide-over case study drawer */}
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
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
              aria-hidden="true"
            />

            <motion.aside
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 28 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 28 }}
              transition={{ duration: 0.24, ease: BASE_EASE }}
              className="relative z-10 flex h-full w-full max-w-[600px] flex-col overflow-y-auto border-l border-line-strong bg-inkbg-card p-6 sm:p-8"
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
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line-strong bg-inkbg-raised text-txt-primary hover:bg-inkbg-elevated"
                  aria-label="Close case study"
                >
                  <X size={16} weight="regular" />
                </button>
              </div>

              <div className="flex-1 py-6 flex flex-col gap-7">
                <div className="rounded-xl border border-line bg-inkbg-deep p-5 flex items-baseline justify-between gap-4">
                  <span className="meta-mono">{selectedProject.metricLabel}</span>
                  <span className="text-3xl font-medium text-txt-primary tabular-nums">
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
                        className={`rounded-md border px-3 h-8 text-xs transition-colors duration-150 ${
                          activeArchStep === index
                            ? "border-txt-primary bg-txt-primary text-inkbg-deep font-medium"
                            : "border-line-strong bg-inkbg-deep text-txt-secondary hover:text-txt-primary"
                        }`}
                      >
                        <span className="font-mono text-[11px] mr-1.5 opacity-75">
                          0{index + 1}
                        </span>
                        {node.step}
                      </button>
                    ))}
                  </div>
                  <div className="rounded-lg border border-line bg-inkbg-deep p-4">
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
                      <span key={tech} className="tag-ink">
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
                  className="btn-primary-sm h-9 px-4"
                >
                  Discuss similar work
                </a>
                <button
                  type="button"
                  onClick={() => handleCopySummary(selectedProject)}
                  className="btn-secondary-sm h-9 px-3.5"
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
