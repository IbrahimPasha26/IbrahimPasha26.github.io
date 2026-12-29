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
    <section id="work" className="scroll-mt-20 hairline-t py-20 sm:py-24 px-6">
      <div className="mx-auto max-w-site">
        <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-prose">
            <p className="meta mb-3">Selected work</p>
            <h2 className="section-title">
              Systems built and supported in practice
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex flex-wrap gap-1 rounded-lg border border-line bg-surface p-1 self-start md:self-auto"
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
                  className={`whitespace-nowrap rounded-md px-3 h-8 text-[13px] transition-colors duration-150 ${
                    active
                      ? "bg-raised text-ink-primary font-medium"
                      : "text-ink-muted hover:text-ink-primary"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </RevealSection>

        {/* Clean editorial index ledger — uniform row heights, aligned columns, zero card clutter */}
        <RevealSection className="hairline-t hairline-b divide-y divide-line">
          <div className="hidden lg:grid grid-cols-12 gap-6 py-3 meta">
            <div className="col-span-5">Project</div>
            <div className="col-span-3">Stack</div>
            <div className="col-span-2 text-right">Outcome</div>
            <div className="col-span-2 text-right">Period</div>
          </div>

          {visibleProjects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group w-full py-5 text-left transition-colors duration-150 hover:bg-surface/80 focus-visible:bg-surface/80"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-6 items-start lg:items-center">
                <div className="lg:col-span-5 flex items-baseline gap-4 min-w-0">
                  <span className="meta w-6 shrink-0">0{idx + 1}</span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="card-title truncate">{project.title}</h3>
                      <ArrowUpRight
                        size={16}
                        weight="regular"
                        className="text-ink-muted shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink-primary"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="body-sm text-ink-muted mt-0.5 truncate">
                      {project.subtitle}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-3 pl-10 lg:pl-0 text-[13px] leading-[20px] text-ink-secondary">
                  {project.stack.slice(0, 3).join(", ")}
                </div>

                <div className="lg:col-span-2 pl-10 lg:pl-0 lg:text-right">
                  <div className="text-[14px] font-medium text-ink-primary tabular-nums">
                    {project.metricValue}
                  </div>
                  <div className="text-[12px] text-ink-muted">
                    {project.metricLabel}
                  </div>
                </div>

                <div className="lg:col-span-2 pl-10 lg:pl-0 lg:text-right meta">
                  {project.period}
                </div>
              </div>
            </button>
          ))}
        </RevealSection>
      </div>

      {/* Calm slide-over case study sheet */}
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
              className="fixed inset-0 bg-black/65"
              aria-hidden="true"
            />

            <motion.aside
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 28 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 28 }}
              transition={{ duration: 0.24, ease: BASE_EASE }}
              className="relative z-10 flex h-full w-full max-w-[600px] flex-col overflow-y-auto border-l border-line bg-surface p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 pb-6 hairline-b">
                <div>
                  <p className="meta mb-2">
                    {selectedProject.organization} · {selectedProject.period}
                  </p>
                  <h3 id="drawer-title" className="text-[24px] leading-[30px] font-medium tracking-[-0.02em] text-ink-primary">
                    {selectedProject.title}
                  </h3>
                  <p className="body-sm text-ink-muted mt-1">{selectedProject.role}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-line bg-raised text-ink-secondary transition-colors duration-150 hover:text-ink-primary hover:bg-hover"
                  aria-label="Close case study"
                >
                  <X size={16} weight="regular" />
                </button>
              </div>

              <div className="flex-1 py-6 flex flex-col gap-7">
                <div className="card p-4 bg-canvas flex items-baseline justify-between gap-4">
                  <span className="meta">{selectedProject.metricLabel}</span>
                  <span className="text-[22px] font-medium text-ink-primary tabular-nums">
                    {selectedProject.metricValue}
                  </span>
                </div>

                <div>
                  <h4 className="meta mb-2">Problem</h4>
                  <p className="body-base">{selectedProject.problem}</p>
                </div>

                <div>
                  <h4 className="meta mb-2">Approach</h4>
                  <p className="body-base">{selectedProject.solution}</p>
                </div>

                <div>
                  <h4 className="meta mb-3">Architecture steps</h4>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {selectedProject.architecture.map((node, index) => (
                      <button
                        key={node.step}
                        type="button"
                        onClick={() => setActiveArchStep(index)}
                        className={`rounded-md border px-3 h-8 text-[13px] transition-colors duration-150 ${
                          activeArchStep === index
                            ? "border-lineStrong bg-raised text-ink-primary font-medium"
                            : "border-line bg-canvas text-ink-muted hover:text-ink-primary"
                        }`}
                      >
                        <span className="meta mr-1.5">0{index + 1}</span>
                        {node.step}
                      </button>
                    ))}
                  </div>
                  <div className="rounded-lg border border-line bg-canvas p-4">
                    <div className="text-[14px] font-medium text-ink-primary">
                      {selectedProject.architecture[activeArchStep]?.step}
                    </div>
                    <p className="body-sm text-ink-secondary mt-1">
                      {selectedProject.architecture[activeArchStep]?.detail}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="meta mb-3">Highlights</h4>
                  <ul className="flex flex-col gap-2">
                    {selectedProject.highlights.map((item) => (
                      <li key={item} className="body-sm text-ink-secondary flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 rounded-full bg-ink-muted shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="meta mb-3">Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span key={tech} className="tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-[12px] leading-[18px] text-ink-muted">
                  {selectedProject.availabilityNote}
                </p>
              </div>

              <div className="pt-5 hairline-t flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  onClick={() => onSelectProject(null)}
                  className="btn-primary h-9 px-4 text-[13px]"
                >
                  Discuss similar work
                </a>
                <button
                  type="button"
                  onClick={() => handleCopySummary(selectedProject)}
                  className="btn-sm h-9 px-3.5"
                >
                  {copiedId === selectedProject.id ? (
                    <>
                      <Check size={14} weight="regular" className="text-status-ok" aria-hidden="true" />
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
