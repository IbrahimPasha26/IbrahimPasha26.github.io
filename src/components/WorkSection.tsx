"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, GitBranch, X } from "@phosphor-icons/react";
import { PROJECTS, type ProjectItem } from "@/lib/portfolio-data";
import { BASE_EASE, RevealSection, usePrefersReducedMotion } from "./MotionPrimitives";
import { TiltCard } from "./TiltCard";

interface WorkSectionProps {
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem | null) => void;
}

const FILTERS = [
  { id: "all", label: "All" },
  { id: "oms", label: "OMS" },
  { id: "fullstack", label: "Full Stack" },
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

const CARD_META = [
  {
    span: "lg:col-span-7",
    accent: "from-cyber-cyan via-sky-400 to-cyber-violet",
    badge: "method-get",
    label: "OMS CORE",
    metricColor: "text-cyber-cyan",
    glare: "rgba(0, 240, 255, 0.18)",
  },
  {
    span: "lg:col-span-5",
    accent: "from-cyber-violet via-cyber-magenta to-cyber-cyan",
    badge: "method-auth",
    label: "FULL STACK",
    metricColor: "text-[#C4B5FD]",
    glare: "rgba(139, 92, 246, 0.20)",
  },
  {
    span: "lg:col-span-5",
    accent: "from-cyber-magenta via-cyber-violet to-cyber-cyan",
    badge: "method-ops",
    label: "SECURITY",
    metricColor: "text-cyber-amber",
    glare: "rgba(217, 70, 239, 0.18)",
  },
  {
    span: "lg:col-span-7",
    accent: "from-cyber-emerald via-cyber-cyan to-cyber-violet",
    badge: "method-post",
    label: "PERFORMANCE",
    metricColor: "text-cyber-emerald",
    glare: "rgba(16, 245, 160, 0.18)",
  },
];

function HologramVisual({ projectId }: { projectId: string }) {
  if (projectId === "hpi-galaxy-oms") {
    return (
      <div className="mt-5 rounded-xl border border-cyber-cyan/20 bg-[#040714]/90 p-3.5 overflow-hidden">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider mb-2">
          <span className="text-ink-muted">Order signal waveform</span>
          <span className="text-cyber-emerald">LIVE SYNC</span>
        </div>
        <svg viewBox="0 0 360 56" className="w-full h-14" aria-hidden="true">
          <defs>
            <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#00F0FF" />
              <stop offset="50%" stopColor="#8B5CF6" />
              <stop offset="100%" stopColor="#10F5A0" />
            </linearGradient>
          </defs>
          <path
            d="M0 32 L42 32 L54 14 L68 44 L82 22 L96 32 L150 32 L162 12 L176 46 L190 18 L206 32 L262 32 L276 10 L292 42 L308 26 L322 32 L360 32"
            fill="none"
            stroke="url(#waveGrad)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-wave-pulse"
          />
          <circle cx="54" cy="14" r="3" fill="#00F0FF" />
          <circle cx="162" cy="12" r="3" fill="#8B5CF6" />
          <circle cx="276" cy="10" r="3" fill="#10F5A0" />
        </svg>
      </div>
    );
  }

  if (projectId === "rural-vocational-platform") {
    return (
      <div className="mt-5 rounded-xl border border-cyber-violet/25 bg-[#040714]/90 p-3.5">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider mb-3">
          <span className="text-ink-muted">Module topology</span>
          <span className="text-[#C4B5FD]">500+ USERS</span>
        </div>
        <div className="grid grid-cols-3 gap-2 font-mono text-[11px] text-center">
          {["ADMIN", "TRAINER", "TRAINEE"].map((role) => (
            <div
              key={role}
              className="rounded-lg border border-cyber-violet/35 bg-cyber-violet/10 py-2 text-white shadow-[0_0_16px_-10px_rgba(139,92,246,0.9)]"
            >
              {role}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (projectId === "tender-booking-system") {
    return (
      <div className="mt-5 rounded-xl border border-cyber-amber/25 bg-[#040714]/90 p-3.5">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider mb-2.5">
          <span className="text-ink-muted">JWT shield delta</span>
          <span className="text-cyber-amber font-semibold">-30% UNAUTHORIZED</span>
        </div>
        <div className="h-2.5 w-full rounded-full bg-white/[0.06] overflow-hidden border border-white/10">
          <div
            className="h-full w-[70%] rounded-full"
            style={{ background: "linear-gradient(90deg, #8B5CF6, #D946EF, #FFB800)" }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="mt-5 rounded-xl border border-cyber-emerald/25 bg-[#040714]/90 p-3.5 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <div className="relative h-14 w-14 shrink-0">
          <svg viewBox="0 0 60 60" className="h-14 w-14 -rotate-90" aria-hidden="true">
            <circle cx="30" cy="30" r="24" fill="none" stroke="rgba(16,245,160,0.16)" strokeWidth="5" />
            <circle
              cx="30"
              cy="30"
              r="24"
              fill="none"
              stroke="#10F5A0"
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="138 151"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center font-mono text-xs font-bold text-cyber-emerald">
            90+
          </span>
        </div>
        <div>
          <div className="font-mono text-xs font-semibold text-white">Lighthouse score</div>
          <div className="font-mono text-[11px] text-ink-muted mt-0.5">
            Tuned Hibernate queries on MySQL
          </div>
        </div>
      </div>
      <span className="hidden sm:inline-flex method-post">OPTIMIZED</span>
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
    <section id="work" className="scroll-mt-24 relative py-20 md:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-site">
        <RevealSection className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-hero">
            <span className="hud-eyebrow mb-4">SYS_MATRIX // INTERACTIVE</span>
            <h2 className="heading-2 text-white">
              Mission-critical{" "}
              <span className="cyber-accent-text">systems &amp; builds</span>
            </h2>
          </div>

          {/* Interactive category filter bar */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex flex-wrap sm:flex-nowrap gap-1.5 rounded-2xl border border-cyber-cyan/20 bg-[#070B1E]/90 p-1.5 backdrop-blur-xl self-start lg:self-auto shrink-0"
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
                  className={`relative whitespace-nowrap rounded-xl px-3.5 py-1.5 font-mono text-xs font-semibold transition-colors ${
                    active ? "!text-[#02050E]" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="work-filter-pill"
                      transition={{ duration: prefersReducedMotion ? 0.01 : 0.28, ease: BASE_EASE }}
                      className="absolute inset-0 rounded-xl shadow-[0_0_20px_-6px_rgba(0,240,255,0.8)]"
                      style={{
                        background: "linear-gradient(115deg, #00F0FF 0%, #8B5CF6 60%, #10F5A0 100%)",
                      }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </RevealSection>

        <motion.div
          layout={!prefersReducedMotion}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => {
              const originalIndex = PROJECTS.findIndex((p) => p.id === project.id);
              const meta = CARD_META[originalIndex % CARD_META.length];
              const colSpan = filter === "all" ? meta.span : "lg:col-span-12";
              return (
                <motion.div
                  key={project.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: BASE_EASE }}
                  className={colSpan}
                >
                  <TiltCard
                    maxTilt={4.5}
                    glareColor={meta.glare}
                    className="group hud-panel hud-corners h-full overflow-hidden hover:border-cyber-cyan/50 transition-colors"
                  >
                    <div
                      className={`h-[2px] w-full bg-gradient-to-r ${meta.accent} opacity-90`}
                      aria-hidden="true"
                    />

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="relative z-10 w-full h-full p-6 text-left flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyber-cyan"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={meta.badge}>{meta.label}</span>
                            <span className="font-mono text-xs text-ink-subtle">
                              {project.code} · {project.period}
                            </span>
                          </div>
                          <span
                            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyber-cyan/25 bg-cyber-cyan/10 text-cyber-cyan transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          >
                            <ArrowUpRight size={17} weight="bold" />
                          </span>
                        </div>

                        <h3 className="heading-5 text-white mt-4">{project.title}</h3>
                        <p className="body-6 text-ink-muted mt-1.5">{project.subtitle}</p>

                        <HologramVisual projectId={project.id} />
                      </div>

                      <div className="mt-5 pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.slice(0, 4).map((tech) => (
                            <span key={tech} className="term-chip">
                              {tech}
                            </span>
                          ))}
                        </div>
                        <div className="text-right">
                          <div className={`font-mono text-base font-bold ${meta.metricColor}`}>
                            {project.metricValue}
                          </div>
                          <div className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                            {project.metricLabel}
                          </div>
                        </div>
                      </div>
                    </button>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Holographic Spec Drawer with Interactive Architecture Nodes */}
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
              transition={{ duration: 0.25, ease: BASE_EASE }}
              onClick={() => onSelectProject(null)}
              className="fixed inset-0 bg-[#02030A]/80 backdrop-blur-sm"
              aria-hidden="true"
            />

            <motion.aside
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 44 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 44 }}
              transition={{ duration: 0.36, ease: BASE_EASE }}
              className="drawer-surface relative z-10 flex h-full w-full max-w-[640px] flex-col overflow-y-auto p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-cyber-cyan/20">
                <div>
                  <div className="flex items-center gap-2 font-mono text-xs mb-2">
                    <span className="method-get">{selectedProject.code}</span>
                    <span className="text-ink-muted">{selectedProject.period}</span>
                  </div>
                  <h3 id="drawer-title" className="heading-4 text-white">
                    {selectedProject.title}
                  </h3>
                  <p className="font-mono text-xs text-cyber-cyan mt-1.5">
                    {selectedProject.role} @ {selectedProject.organization}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyber-cyan/30 bg-cyber-cyan/10 text-cyber-cyan hover:bg-cyber-cyan/20"
                  aria-label="Close spec drawer"
                >
                  <X size={18} weight="bold" />
                </button>
              </div>

              <div className="flex-1 py-6 flex flex-col gap-6">
                <div className="hud-card p-4 flex items-center justify-between gap-4 border-cyber-cyan/30">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-cyber-cyan">
                      Key metric
                    </p>
                    <p className="font-mono text-2xl font-bold text-white mt-1">
                      {selectedProject.metricValue}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-ink-muted text-right">
                    {selectedProject.metricLabel}
                  </span>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-cyber-cyan mb-2">
                    Problem statement
                  </h4>
                  <p className="body-6 text-ink-secondary">{selectedProject.problem}</p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-cyber-cyan mb-2">
                    System approach
                  </h4>
                  <p className="body-6 text-ink-secondary">{selectedProject.solution}</p>
                </div>

                {/* Interactive Architecture Node Explorer */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <GitBranch size={15} weight="bold" className="text-cyber-emerald" aria-hidden="true" />
                    <h4 className="font-mono text-xs uppercase tracking-widest text-cyber-cyan">
                      Interactive architecture flow
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {selectedProject.architecture.map((node, index) => (
                      <button
                        key={node.step}
                        type="button"
                        onClick={() => setActiveArchStep(index)}
                        className={`rounded-lg border px-3 py-1.5 font-mono text-xs transition-colors ${
                          activeArchStep === index
                            ? "border-cyber-emerald/55 bg-cyber-emerald/15 text-cyber-emerald"
                            : "border-white/10 bg-white/[0.03] text-ink-muted hover:text-white"
                        }`}
                      >
                        0{index + 1} · {node.step}
                      </button>
                    ))}
                  </div>
                  <div className="term-subpanel p-4 border-cyber-emerald/30">
                    <div className="font-mono text-xs font-semibold text-white mb-1">
                      {selectedProject.architecture[activeArchStep]?.step}
                    </div>
                    <p className="caption-2 text-ink-secondary">
                      {selectedProject.architecture[activeArchStep]?.detail}
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-widest text-cyber-cyan mb-2">
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span key={tech} className="term-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-cyber-cyan/20 flex flex-wrap items-center gap-3">
                <a
                  href="#contact"
                  onClick={() => onSelectProject(null)}
                  className="btn-primary text-xs"
                >
                  DISCUSS SYSTEM
                </a>
                <button
                  type="button"
                  onClick={() => handleCopySummary(selectedProject)}
                  className="btn-secondary text-xs"
                >
                  {copiedId === selectedProject.id ? (
                    <>
                      <Check size={14} weight="bold" className="text-cyber-emerald" aria-hidden="true" />
                      COPIED
                    </>
                  ) : (
                    <>
                      <Copy size={14} weight="bold" aria-hidden="true" />
                      COPY BRIEF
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
