"use client";

export function AmbientBackground() {
  return (
    <div
      className="no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #060918 0%, #04050B 46%, #070618 100%)",
      }}
      aria-hidden="true"
    >
      {/* Volumetric Cyber Energy Core Orbs */}
      <div
        className="absolute -top-[18%] left-[8%] h-[60vw] w-[60vw] max-h-[760px] max-w-[760px] rounded-full blur-[120px] animate-orb-a"
        style={{
          background:
            "radial-gradient(circle, rgba(0, 240, 255, 0.22) 0%, rgba(56, 189, 248, 0.08) 45%, transparent 72%)",
        }}
      />
      <div
        className="absolute top-[12%] -right-[12%] h-[58vw] w-[58vw] max-h-[740px] max-w-[740px] rounded-full blur-[130px] animate-orb-b"
        style={{
          background:
            "radial-gradient(circle, rgba(139, 92, 246, 0.30) 0%, rgba(217, 70, 239, 0.12) 45%, transparent 72%)",
        }}
      />
      <div
        className="absolute -bottom-[18%] left-[25%] h-[54vw] w-[54vw] max-h-[680px] max-w-[680px] rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 245, 160, 0.15) 0%, transparent 70%)",
        }}
      />

      {/* Futuristic 3D Perspective Horizon Floor Grid */}
      <div className="absolute inset-x-[-20%] bottom-[-8%] h-[62vh] perspective-grid-plane animate-grid-drift opacity-75" />

      {/* Subtle Ambient Dot Matrix */}
      <div className="absolute inset-0 cyber-dot-matrix" />

      {/* Smooth Vertical Telemetry Scanline */}
      <div
        className="absolute inset-x-0 top-0 h-[180px] animate-scan-down"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(0, 240, 255, 0.06) 50%, rgba(0, 240, 255, 0.18) 98%, transparent 100%)",
        }}
      />

      {/* Micro Film Grain */}
      <div className="absolute inset-0 cyber-noise" />
    </div>
  );
}
