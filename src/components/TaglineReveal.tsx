"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./MotionPrimitives";

const TAGLINE_LINES = [
  "Production reliability is not guesswork.",
  "It is calm tracing, clear APIs, and",
  "every order reaching its final state.",
];

export function TaglineReveal() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const words = TAGLINE_LINES.join(" ").split(" ");
  const [activeCount, setActiveCount] = useState<number>(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setActiveCount(words.length);
      return;
    }

    const node = containerRef.current;
    if (!node) return;

    let rafId = 0;

    const updateProgress = () => {
      const rect = node.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;
      const start = viewportH * 0.92;
      const end = viewportH * 0.38;
      const raw = (start - rect.top) / (start - end);
      const progress = Math.max(0, Math.min(1, raw));
      setActiveCount(Math.round(progress * words.length));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        updateProgress();
        rafId = 0;
      });
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onScroll, { passive: true });

    const observer = new IntersectionObserver(() => updateProgress(), {
      threshold: [0, 0.25, 0.5, 0.75, 1],
    });
    observer.observe(node);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, words.length]);

  let wordCursor = 0;

  return (
    <section
      ref={containerRef}
      aria-label="Engineering philosophy"
      className="hud-divider relative py-24 md:py-28 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-site">
        <span className="hud-eyebrow mb-5">CORE_DIRECTIVE</span>
        <h2 className="heading-2 max-w-hero leading-[1.12]">
          {TAGLINE_LINES.map((line, lineIdx) => (
            <span key={lineIdx} className="block">
              {line.split(" ").map((word, wIdx) => {
                const index = wordCursor++;
                const isRevealed = prefersReducedMotion || index < activeCount;
                const isAccent = lineIdx === 2 && wIdx >= 2;
                return (
                  <span
                    key={`${lineIdx}-${wIdx}`}
                    className={`inline-block mr-[0.26em] transition-opacity duration-500 ease-base ${
                      isAccent ? "cyber-accent-text" : "text-white"
                    }`}
                    style={{ opacity: isRevealed ? 1 : 0.24 }}
                  >
                    {word}
                  </span>
                );
              })}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
