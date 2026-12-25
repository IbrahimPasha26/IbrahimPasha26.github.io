import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Ibrahim Pasha J — Futuristic Backend Engineer Portfolio";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#04050B",
          backgroundImage:
            "radial-gradient(circle at 18% 0%, rgba(0,240,255,0.28), transparent 52%), radial-gradient(circle at 86% 90%, rgba(139,92,246,0.34), transparent 50%)",
          padding: "72px",
          color: "#F4F8FF",
          border: "2px solid rgba(0,240,255,0.28)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontSize: "26px", fontWeight: 700, color: "#00F0FF" }}>
            IBRAHIM.DEV
          </div>
          <div style={{ fontSize: "18px", color: "#10F5A0" }}>
            SYSTEM ONLINE // BLR-01
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "920px" }}>
          <div style={{ fontSize: "66px", fontWeight: 700, lineHeight: 1.04, letterSpacing: "-0.03em" }}>
            Engineering next-gen backend reliability
          </div>
          <div style={{ fontSize: "26px", color: "#A78BFA" }}>
            Java · Spring Boot · IBM Sterling OMS · Enterprise Systems
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(0,240,255,0.22)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#8B9DC3",
          }}
        >
          <div>Software Engineer Analyst @ Capgemini</div>
          <div>ibrahimpasha.j26@gmail.com</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
