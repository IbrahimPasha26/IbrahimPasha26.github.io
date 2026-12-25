"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  MagnifyingGlass,
  ArrowRight,
  WarningCircle,
  Copy,
  FileText,
  FolderOpen,
  AddressBook,
  X,
} from "@phosphor-icons/react";
import { PROFILE, PROJECTS, type ProjectItem } from "@/lib/portfolio-data";
import { downloadVCard } from "@/lib/vcard";
import { BASE_EASE } from "./MotionPrimitives";

interface CommandAction {
  id: string;
  label: string;
  group: string;
  hint: string;
  icon: "nav" | "project" | "demo" | "copy" | "resume" | "vcard";
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onTriggerDemo: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onTriggerDemo,
}: CommandPaletteProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const actions: CommandAction[] = useMemo(() => {
    const goTo = (hash: string) => {
      onClose();
      const target = document.getElementById(hash);
      if (target) {
        target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      } else {
        window.location.hash = hash;
      }
    };

    const base: CommandAction[] = [
      {
        id: "demo",
        label: "Simulate stuck order incident",
        group: "Interactive",
        hint: "Hero demo",
        icon: "demo",
        run: () => {
          onClose();
          onTriggerDemo();
          const el = document.getElementById("pipeline-demo");
          el?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
        },
      },
      {
        id: "copy-email",
        label: `Copy email (${PROFILE.email})`,
        group: "Quick actions",
        hint: "Clipboard",
        icon: "copy",
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopiedNotice(true);
            window.setTimeout(() => {
              setCopiedNotice(false);
              onClose();
            }, 900);
          } catch {
            onClose();
          }
        },
      },
      {
        id: "resume",
        label: "Open printable resume",
        group: "Quick actions",
        hint: "/resume",
        icon: "resume",
        run: () => {
          onClose();
          router.push("/resume");
        },
      },
      {
        id: "vcard",
        label: "Download contact card (.vcf)",
        group: "Quick actions",
        hint: "vCard",
        icon: "vcard",
        run: () => {
          downloadVCard();
          onClose();
        },
      },
      { id: "nav-work", label: "Go to selected systems", group: "Navigate", hint: "#work", icon: "nav", run: () => goTo("work") },
      { id: "nav-craft", label: "Go to technical craft", group: "Navigate", hint: "#capabilities", icon: "nav", run: () => goTo("capabilities") },
      { id: "nav-exp", label: "Go to experience and credentials", group: "Navigate", hint: "#experience", icon: "nav", run: () => goTo("experience") },
      { id: "nav-faq", label: "Go to FAQ", group: "Navigate", hint: "#faq", icon: "nav", run: () => goTo("faq") },
      { id: "nav-contact", label: "Go to contact form", group: "Navigate", hint: "#contact", icon: "nav", run: () => goTo("contact") },
    ];

    const projectActions: CommandAction[] = PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      label: project.title,
      group: "Case studies",
      hint: project.code,
      icon: "project",
      run: () => {
        onClose();
        onSelectProject(project);
      },
    }));

    return [...base, ...projectActions];
  }, [onClose, onSelectProject, onTriggerDemo, prefersReducedMotion, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIndex(0);
      setCopiedNotice(false);
      document.body.style.overflow = "hidden";
      window.setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  const renderIcon = (kind: CommandAction["icon"]) => {
    switch (kind) {
      case "demo":
        return <WarningCircle size={16} weight="bold" className="text-signal-warn" />;
      case "copy":
        return <Copy size={16} weight="bold" className="text-ink-muted" />;
      case "resume":
        return <FileText size={16} weight="bold" className="text-ink-muted" />;
      case "vcard":
        return <AddressBook size={16} weight="bold" className="text-ink-muted" />;
      case "project":
        return <FolderOpen size={16} weight="bold" className="text-ink-muted" />;
      default:
        return <ArrowRight size={16} weight="bold" className="text-ink-subtle" />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: BASE_EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-[#040608]/80"
            aria-hidden="true"
          />

          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: BASE_EASE }}
            className="hud-panel hud-corners relative z-10 w-full max-w-[560px] overflow-hidden shadow-[0_0_60px_-18px_rgba(0,240,255,0.5)]"
          >
            <div className="flex items-center gap-3 border-b border-cyber-cyan/20 bg-[#060B1E]/90 px-4 py-3">
              <MagnifyingGlass size={18} weight="bold" className="text-ink-subtle shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search commands, systems, or actions"
                className="w-full bg-transparent body-6 text-ink-primary placeholder:text-ink-subtle focus:outline-none"
                aria-label="Search commands"
              />
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-stroke-default bg-surface-card text-ink-muted hover:text-ink-primary"
                aria-label="Close command palette"
              >
                <X size={14} weight="bold" />
              </button>
            </div>

            <div className="max-h-[340px] overflow-y-auto p-2">
              {copiedNotice ? (
                <div className="p-6 text-center caption-1 text-signal-ok">
                  Email copied to clipboard.
                </div>
              ) : filtered.length === 0 ? (
                <div className="p-6 text-center body-6 text-ink-muted">
                  No matching commands. Try searching for work, resume, or stuck order.
                </div>
              ) : (
                <ul role="listbox" aria-label="Available commands" className="flex flex-col gap-1">
                  {filtered.map((action, idx) => {
                    const active = idx === selectedIndex;
                    return (
                      <li key={action.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={action.run}
                          role="option"
                          aria-selected={active}
                          className={`w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-left font-mono transition-colors duration-150 ${
                            active
                              ? "bg-cyber-cyan/15 border border-cyber-cyan/45 text-white"
                              : "border border-transparent text-ink-secondary hover:bg-white/[0.04]"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span className="shrink-0" aria-hidden="true">
                              {renderIcon(action.icon)}
                            </span>
                            <div className="min-w-0">
                              <div className="title-4 truncate">{action.label}</div>
                              <div className="caption-5 text-ink-subtle">{action.group}</div>
                            </div>
                          </div>
                          <span className="font-mono text-xs text-ink-subtle shrink-0">
                            {action.hint}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-cyber-cyan/15 bg-[#040714] px-4 py-2 font-mono text-[11px] text-ink-subtle">
              <span>Arrow keys to move</span>
              <span>Enter to select · Esc to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
