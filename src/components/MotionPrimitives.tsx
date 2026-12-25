"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export const BASE_EASE = [0.22, 1, 0.36, 1] as const;

export function usePrefersReducedMotion(): boolean {
  // Always start false so SSR and first client hydration render match identically
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function RevealSection({
  children,
  className = "",
  delay = 0,
  yOffset = 32,
}: RevealSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const checkAlreadyPast = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.96) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkAlreadyPast()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "0px 0px 80px 0px", threshold: 0 }
    );

    observer.observe(el);

    let rafId = 0;
    const onScrollFallback = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        if (checkAlreadyPast()) {
          observer.disconnect();
        }
        rafId = 0;
      });
    };

    window.addEventListener("scroll", onScrollFallback, { passive: true });
    document.addEventListener("scroll", onScrollFallback, { passive: true, capture: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollFallback);
      document.removeEventListener("scroll", onScrollFallback, { capture: true });
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  const show = prefersReducedMotion || visible;

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: show ? 1 : 0,
        transform: show || prefersReducedMotion ? "translateY(0px)" : `translateY(${yOffset}px)`,
        transition: prefersReducedMotion
          ? "opacity 200ms cubic-bezier(0.22, 1, 0.36, 1)"
          : `opacity 650ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 650ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}s`,
        willChange: show ? "auto" : "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}
