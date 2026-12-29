"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "./MotionPrimitives";

export type PipelineSimState = "healthy" | "stuck" | "tracing" | "resolved";

interface GlyphHeroCanvasProps {
  simState: PipelineSimState;
}

const CHARS = ".:/=+-#{}[]01";

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function mixRGB(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  const k = clamp01(t);
  return [
    Math.round(a[0] + (b[0] - a[0]) * k),
    Math.round(a[1] + (b[1] - a[1]) * k),
    Math.round(a[2] + (b[2] - a[2]) * k),
  ];
}

function distToSegment(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number
) {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return { d: Math.hypot(px - ax, py - ay), t: 0 };
  const t = clamp01(((px - ax) * dx + (py - ay) * dy) / lenSq);
  return { d: Math.hypot(px - (ax + t * dx), py - (ay + t * dy)), t };
}

function pointInTri(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number
) {
  const v0x = cx - ax;
  const v0y = cy - ay;
  const v1x = bx - ax;
  const v1y = by - ay;
  const v2x = px - ax;
  const v2y = py - ay;

  const dot00 = v0x * v0x + v0y * v0y;
  const dot01 = v0x * v1x + v0y * v1y;
  const dot02 = v0x * v2x + v0y * v2y;
  const dot11 = v1x * v1x + v1y * v1y;
  const dot12 = v1x * v2x + v1y * v2y;

  const inv = 1 / (dot00 * dot11 - dot01 * dot01 || 1);
  const u = (dot11 * dot02 - dot01 * dot12) * inv;
  const v = (dot00 * dot12 - dot01 * dot02) * inv;
  return u >= 0 && v >= 0 && u + v <= 1;
}

export function GlyphHeroCanvas({ simState }: GlyphHeroCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const simRef = useRef<PipelineSimState>(simState);
  const redrawRef = useRef<(() => void) | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Keep latest state in ref AND trigger immediate redraw (works under reduced motion too!)
  useEffect(() => {
    simRef.current = simState;
    redrawRef.current?.();
  }, [simState]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cell = 8;

    let width = 640;
    let height = 460;
    let cols = Math.floor(width / cell);
    let rows = Math.floor(height / cell);
    let currentStep = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      // Guard against transient 0px layout reads so canvas never blanks
      if (rect.width < 120 || rect.height < 120) return;
      width = Math.round(rect.width);
      height = Math.round(rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.floor(width / cell);
      rows = Math.floor(height / cell);
    };

    resize();

    let pointerX = 0.52;
    let pointerY = 0.42;
    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;
      pointerX = clamp01((e.clientX - rect.left) / rect.width);
      pointerY = clamp01((e.clientY - rect.top) / rect.height);
    };

    const draw = (step: number) => {
      currentStep = step;
      if (width < 120 || height < 120) return;

      ctx.clearRect(0, 0, width, height);
      ctx.font = `500 ${cell + 0.5}px "Geist Mono", ui-monospace, monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const state = simRef.current;
      const t = step * 0.14;

      // Sculpted soaring aerodynamic routing dart (paper-plane / telemetry vector)
      // pointing cleanly up-left toward the Order captured origin vertex
      const tipX = 0.16;
      const tipY = 0.24;
      const upperRightX = 0.89;
      const upperRightY = 0.44;
      const upperFoldX = 0.72;
      const upperFoldY = 0.58;
      const innerCreaseX = 0.65;
      const innerCreaseY = 0.74;
      const lowerWingX = 0.52;
      const lowerWingY = 0.64;

      // Soft cobalt contour mounds behind the dart (echoing clouds/topology layers)
      const mounds = [
        { cx: 0.28, cy: 0.60, rx: 0.22, ry: 0.15, h: 0.44 },
        { cx: 0.60, cy: 0.34, rx: 0.26, ry: 0.22, h: 0.60 },
        { cx: 0.82, cy: 0.58, rx: 0.22, ry: 0.22, h: 0.54 },
      ];

      const stateGlow: [number, number, number] =
        state === "stuck"
          ? [229, 72, 77]
          : state === "tracing"
          ? [229, 169, 60]
          : [76, 195, 138];

      const deepNight: [number, number, number] = [14, 28, 76];
      const richCobalt: [number, number, number] = [32, 82, 214];
      const brightBlue: [number, number, number] = [125, 179, 255];
      const luminousWhite: [number, number, number] = [240, 245, 255];
      const warmFold: [number, number, number] = [138, 86, 56];

      const packetU = (t * 0.24) % 1;

      for (let ry = 0; ry < rows; ry++) {
        const ny = (ry + 0.5) / rows;
        for (let cx = 0; cx < cols; cx++) {
          const nx = (cx + 0.5) / cols;

          // Rich vertical cobalt matrix backdrop curtain sweeping behind right 85%
          const curtainWave =
            Math.sin(nx * 26 + t * 0.28) * 0.5 +
            Math.cos(ny * 12 - t * 0.22) * 0.5;
          const xFade = clamp01((nx - 0.04) * 1.45);
          const yFade = clamp01(1 - Math.pow((ny - 0.5) * 1.95, 2));
          let light = Math.max(0, (0.20 + 0.09 * curtainWave) * xFade * yFade);
          let col: [number, number, number] = mixRGB(deepNight, richCobalt, 0.4 + light * 1.4);

          // Layered cloud/topology contours behind the dart
          let moundEnergy = 0;
          for (const m of mounds) {
            const dx = (nx - m.cx) / m.rx;
            const dy = (ny - m.cy) / m.ry;
            const r2 = dx * dx + dy * dy;
            if (r2 < 1.35) {
              const e = Math.exp(-r2 * 2.0) * m.h;
              const ring = Math.sin(Math.sqrt(r2) * 11 - t * 0.35) * 0.04;
              moundEnergy = Math.max(moundEnergy, e + ring);
            }
          }
          if (moundEnergy > 0.07) {
            const mMix = clamp01((moundEnergy - 0.07) * 1.9);
            col = mixRGB(col, mixRGB(richCobalt, brightBlue, mMix * 0.52), mMix * 0.88);
            light = Math.max(light, 0.18 + mMix * 0.40);
          }

          // Trailing slipstream vector packet
          const trail = distToSegment(nx, ny, tipX, tipY, 0.96, 0.78);
          if (trail.d < 0.04 && trail.t > 0.18) {
            const pulse = Math.exp(-Math.pow((trail.t - packetU) * 7.2, 2));
            if (pulse > 0.1) {
              const gAmt = pulse * (1 - trail.d / 0.04);
              col = mixRGB(col, stateGlow, gAmt * 0.9);
              light = Math.max(light, 0.30 + gAmt * 0.65);
            }
          }

          // Main sunlit upper wing plane
          const inUpperWing = pointInTri(
            nx, ny, tipX, tipY, upperRightX, upperRightY, upperFoldX, upperFoldY
          );
          // Broad bright primary body wing (left-lower sunlit facet)
          const inBodyWing = pointInTri(
            nx, ny, tipX, tipY, upperFoldX, upperFoldY, lowerWingX, lowerWingY
          );
          // Deep shaded crease fold giving strong 3D volume
          const inFoldCrease = pointInTri(
            nx, ny, tipX, tipY, upperFoldX, upperFoldY, innerCreaseX, innerCreaseY
          );
          // Crisp lower right shadow stabilizer fin
          const inTailFin = pointInTri(
            nx, ny, upperFoldX, upperFoldY, innerCreaseX, innerCreaseY, 0.78, 0.66
          );

          if (inUpperWing) {
            const grad = clamp01((nx - tipX) / (upperRightX - tipX));
            const pointerBias = (pointerX - 0.5) * 0.10 - (pointerY - 0.4) * 0.06;
            const shade = clamp01(0.92 - grad * 0.46 + pointerBias);
            col = mixRGB(brightBlue, luminousWhite, shade);
            light = 0.72 + shade * 0.28;
          }

          if (inBodyWing) {
            const grad = clamp01((ny - tipY) / (lowerWingY - tipY));
            col = mixRGB(luminousWhite, mixRGB(brightBlue, [96, 128, 198], 0.45), grad * 0.55);
            light = 0.68 + (1 - grad) * 0.30;
          }

          if (inFoldCrease) {
            const grad = clamp01((ny - upperFoldY) / 0.18);
            col = mixRGB(
              warmFold,
              stateGlow,
              state === "healthy" ? 0.16 : 0.72 * (1 - grad * 0.35)
            );
            light = 0.44 + (1 - grad) * 0.32;
          }

          if (inTailFin) {
            col = mixRGB(warmFold, richCobalt, 0.45);
            light = 0.42;
          }

          // State-reactive beacon wave around the SAP crease when incident active
          const sapDist = Math.hypot(nx - 0.56, ny - 0.58);
          if (state !== "healthy" && sapDist < 0.22) {
            const wave = Math.sin(sapDist * 34 - t * 2.2) * 0.5 + 0.5;
            const amt = clamp01((1 - sapDist / 0.22) * (0.48 + 0.38 * wave));
            col = mixRGB(col, stateGlow, amt);
            light = Math.max(light, 0.46 + amt * 0.48);
          }

          // Razor-sharp glowing origami edges
          const e1 = distToSegment(nx, ny, tipX, tipY, upperRightX, upperRightY).d;
          const e2 = distToSegment(nx, ny, tipX, tipY, upperFoldX, upperFoldY).d;
          const e3 = distToSegment(nx, ny, tipX, tipY, lowerWingX, lowerWingY).d;
          const e4 = distToSegment(nx, ny, upperFoldX, upperFoldY, innerCreaseX, innerCreaseY).d;
          const minEdge = Math.min(e1, e2, e3, e4);
          if (minEdge < 0.008) {
            col = mixRGB(col, luminousWhite, 0.85);
            light = Math.max(light, 0.96);
          }

          if (light < 0.07) continue;

          const seed = Math.sin(cx * 12.9898 + ry * 78.233) * 43758.5453;
          const frac = seed - Math.floor(seed);
          const jitter = Math.sin(frac * 40 + t * 1.4) > 0.88 ? 1 : 0;
          const charIdx = Math.min(
            CHARS.length - 1,
            Math.max(0, Math.floor(clamp01(light) * (CHARS.length - 1)) + jitter)
          );

          const alpha = clamp01(0.28 + light * 0.72);
          ctx.fillStyle = `rgba(${col[0]}, ${col[1]}, ${col[2]}, ${alpha.toFixed(3)})`;
          ctx.fillText(CHARS[charIdx], cx * cell + cell / 2, ry * cell + cell / 2);
        }
      }
    };

    redrawRef.current = () => {
      resize();
      draw(currentStep);
    };

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) draw(currentStep);
    });
    io.observe(canvas);

    const onResize = () => {
      resize();
      draw(currentStep);
    };
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    draw(0);

    let rafId = 0;
    let last = 0;
    let step = 0;
    const fps = 10;

    if (!prefersReducedMotion) {
      const loop = (now: number) => {
        rafId = window.requestAnimationFrame(loop);
        if (!visible || now - last < 1000 / fps) return;
        last = now;
        draw(step++);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      redrawRef.current = null;
      io.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  const sapLabel =
    simState === "stuck"
      ? "Blocked · SAP"
      : simState === "tracing"
      ? "Tracing · SAP"
      : simState === "resolved"
      ? "Cleared · SAP"
      : "SAP handoff";

  const sapTagTone =
    simState === "stuck"
      ? "bg-sem-err text-[#140505]"
      : simState === "tracing"
      ? "bg-sem-warn text-[#171104]"
      : "bg-sem-ok text-[#04170E]";

  return (
    <div
      className="relative w-full h-[380px] sm:h-[430px] lg:h-[470px] select-none"
      aria-label="Interactive glyph-matrix telemetry illustration representing IBM Sterling OMS order routing"
    >
      <canvas
        ref={canvasRef}
        className="h-full w-full block"
        style={{
          WebkitMaskImage:
            "radial-gradient(ellipse 92% 88% at 58% 48%, #000 58%, transparent 100%)",
          maskImage:
            "radial-gradient(ellipse 92% 88% at 58% 48%, #000 58%, transparent 100%)",
        }}
      />

      {/* Crisp pinned callouts anchored strictly OFF the bright wing faces onto exact vertices */}
      <div className="pointer-events-none hidden sm:block absolute inset-0">
        {/* Top-left: exact nose tip (16%, 24%) */}
        <div className="absolute left-[4%] top-[8%] flex flex-col items-end">
          <span className="rounded bg-sem-ok px-2 py-0.5 font-mono text-[11px] font-medium text-[#04170E] shadow-md whitespace-nowrap">
            Order captured
          </span>
          <div className="mr-1 h-11 w-px bg-sem-ok/85" />
          <div className="mr-[1px] h-1.5 w-1.5 bg-sem-ok" />
        </div>

        {/* Top-right: upper wing ridge (70%, 38%) */}
        <div className="absolute left-[63%] top-[16%] flex flex-col items-center">
          <span className="rounded bg-sem-ok px-2 py-0.5 font-mono text-[11px] font-medium text-[#04170E] shadow-md whitespace-nowrap">
            Inventory feed
          </span>
          <div className="h-12 w-px bg-sem-ok/85" />
          <div className="h-1.5 w-1.5 bg-sem-ok" />
        </div>

        {/* Lower-left margin: cleanly outside bright wing, pointing up-right to fold vertex */}
        <div className="absolute left-[26%] top-[56%] flex flex-col items-center">
          <div className="h-1.5 w-1.5 bg-white" />
          <div className="h-10 w-px bg-white/75" />
          <span
            className={`rounded px-2 py-0.5 font-mono text-[11px] font-medium shadow-md whitespace-nowrap transition-colors duration-200 ${sapTagTone}`}
          >
            {sapLabel}
          </span>
        </div>

        {/* Lower-right: anchored directly on crease tail edge (66%, 68%) */}
        <div className="absolute left-[62%] top-[62%] flex flex-col items-center">
          <div className="h-1.5 w-1.5 bg-sem-ok" />
          <div className="h-10 w-px bg-sem-ok/85" />
          <span className="rounded bg-sem-ok px-2 py-0.5 font-mono text-[11px] font-medium text-[#04170E] shadow-md whitespace-nowrap">
            Closed cleanly
          </span>
        </div>
      </div>
    </div>
  );
}
