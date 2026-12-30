"use client";

import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./MotionPrimitives";

const TAGLINE_LINES = [
  "Production reliability is not guesswork.",
  "It is calm tracing, clear contracts, and",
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
      const start = viewportH * 0.9;
      const end = viewportH * 0.36;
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
      aria-label="Engineering principle"
      className="relative overflow-hidden border-y border-[#111a30] bg-[#111a30] py-24 sm:py-36 px-4 sm:px-6"
    >
      <div className="mx-auto max-w-site">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
          <p className="lg:col-span-3 pt-2 font-mono text-xs uppercase tracking-[0.18em] text-[#a9bcff] flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#a9bcff]" aria-hidden="true" />
            The principle
          </p>
          <h2 className="lg:col-span-9 text-[34px] sm:text-5xl lg:text-6xl font-medium tracking-[-0.045em] leading-[1.02] text-[#f4f6fb] max-w-[900px]" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>
            {TAGLINE_LINES.map((line, lineIdx) => (
              <span key={lineIdx} className="block">
                {line.split(" ").map((word, wIdx) => {
                  const index = wordCursor++;
                  const isRevealed = prefersReducedMotion || index < activeCount;
                  return (
                    <span
                      key={`${lineIdx}-${wIdx}`}
                      className="inline-block mr-[0.22em] transition-opacity duration-300 ease-base"
                      style={{ opacity: isRevealed ? 1 : 0.22 }}
                    >
                      {word}
                    </span>
                  );
                })}
              </span>
            ))}
          </h2>
        </div>
      </div>
    </section>
  );
}
