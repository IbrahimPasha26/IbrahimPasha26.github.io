import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Ibrahim Pasha J — Backend Engineer";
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
          backgroundColor: "#f6f7fb",
          padding: "72px",
          color: "#101828",
          border: "1px solid rgba(16,24,40,0.12)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "9999px",
                backgroundColor: "#385be8",
              }}
            />
            <div style={{ fontSize: "24px", fontWeight: 500, color: "#101828" }}>
              Ibrahim Pasha J
            </div>
          </div>
          <div style={{ fontSize: "18px", color: "#77839a" }}>
            Bengaluru · IST and US hours
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "880px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
              color: "#101828",
            }}
          >
            Orders don&apos;t move themselves.
          </div>
          <div style={{ fontSize: "26px", color: "#4b5870" }}>
            Java · Spring Boot · SQL · IBM Sterling OMS
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(16,24,40,0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#77839a",
          }}
        >
          <div>Software Engineer Analyst at Capgemini</div>
          <div>ibrahimpasha.j26@gmail.com</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
