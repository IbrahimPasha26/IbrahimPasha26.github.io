"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  AddressBook,
  ArrowRight,
  Copy,
  FileText,
  FolderOpen,
  MagnifyingGlass,
  Warning,
  X,
} from "@phosphor-icons/react";
import { PROFILE, PROJECTS, type ProjectItem } from "@/lib/portfolio-data";
import { downloadVCard } from "@/lib/vcard";
import { BASE_EASE, usePrefersReducedMotion } from "./MotionPrimitives";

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
  const prefersReducedMotion = usePrefersReducedMotion();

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
        label: "Simulate incident",
        group: "Actions",
        hint: "Trace",
        icon: "demo",
        run: () => {
          onClose();
          onTriggerDemo();
          document
            .getElementById("pipeline-demo")
            ?.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "center" });
        },
      },
      {
        id: "copy-email",
        label: `Copy email (${PROFILE.email})`,
        group: "Actions",
        hint: "Copy",
        icon: "copy",
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            setCopiedNotice(true);
            window.setTimeout(() => {
              setCopiedNotice(false);
              onClose();
            }, 800);
          } catch {
            onClose();
          }
        },
      },
      {
        id: "vcard",
        label: "Save contact card (.vcf)",
        group: "Actions",
        hint: "Download",
        icon: "vcard",
        run: () => {
          downloadVCard();
          onClose();
        },
      },
      {
        id: "resume",
        label: "Open resume",
        group: "Pages",
        hint: "/resume",
        icon: "resume",
        run: () => {
          onClose();
          router.push("/resume");
        },
      },
      { id: "nav-work", label: "Work", group: "Sections", hint: "#work", icon: "nav", run: () => goTo("work") },
      { id: "nav-craft", label: "Workbench", group: "Sections", hint: "#capabilities", icon: "nav", run: () => goTo("capabilities") },
      { id: "nav-exp", label: "Experience", group: "Sections", hint: "#experience", icon: "nav", run: () => goTo("experience") },
      { id: "nav-faq", label: "Questions", group: "Sections", hint: "#faq", icon: "nav", run: () => goTo("faq") },
      { id: "nav-contact", label: "Contact", group: "Sections", hint: "#contact", icon: "nav", run: () => goTo("contact") },
    ];

    const projectActions: CommandAction[] = PROJECTS.map((project, idx) => ({
      id: `proj-${project.id}`,
      label: project.title,
      group: "Projects",
      hint: `0${idx + 1}`,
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
      window.setTimeout(() => inputRef.current?.focus(), 30);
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
    const props = { size: 16, weight: "regular" as const, className: "text-txt-muted" };
    switch (kind) {
      case "demo":
        return <Warning {...props} />;
      case "copy":
        return <Copy {...props} />;
      case "resume":
        return <FileText {...props} />;
      case "vcard":
        return <AddressBook {...props} />;
      case "project":
        return <FolderOpen {...props} />;
      default:
        return <ArrowRight {...props} />;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-start justify-center pt-[12vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command menu"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: BASE_EASE }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: -8 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.2, ease: BASE_EASE }}
            style={{ transformOrigin: "72% 0%" }}
            className="relative z-10 w-full max-w-[540px] rounded-xl border border-line-strong bg-base-surface shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 border-b border-line px-4 h-12">
              <MagnifyingGlass size={16} weight="regular" className="text-txt-muted shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pages, projects, or actions"
                className="w-full bg-transparent text-sm text-txt-primary placeholder:text-txt-muted focus:outline-none"
                aria-label="Search commands"
              />
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded border border-line-strong bg-base-card text-txt-muted hover:text-txt-primary"
                aria-label="Close"
              >
                <X size={14} weight="regular" />
              </button>
            </div>

            <div className="max-h-[320px] overflow-y-auto p-2">
              {copiedNotice ? (
                <div className="p-6 text-center text-xs text-sem-ok">
                  Email copied to clipboard
                </div>
              ) : filtered.length === 0 ? (
                <div className="p-6 text-center text-sm text-txt-muted">
                  No matching commands
                </div>
              ) : (
                <ul role="listbox" aria-label="Commands" className="flex flex-col gap-0.5">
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
                          className={`w-full h-10 sm:h-9 flex items-center justify-between gap-3 rounded-md px-3 text-left transition-colors duration-100 ${
                            active
                              ? "bg-base-raised text-txt-primary"
                              : "text-txt-secondary hover:bg-base-raised/60"
                          }`}
                        >
                          <span className="flex items-center gap-2.5 min-w-0">
                            <span className="w-4 shrink-0" aria-hidden="true">
                              {renderIcon(action.icon)}
                            </span>
                            <span className="text-sm truncate">{action.label}</span>
                          </span>
                          <span className="keycap shrink-0">{action.hint}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-line bg-base-deep px-4 py-2 meta-mono">
              <span>Arrows to move</span>
              <span>Enter to select · Esc to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
