import { PROFILE } from "./portfolio-data";

export function downloadVCard(): void {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:Pasha J;Ibrahim;;;`,
    `FN:${PROFILE.name}`,
    `ORG:${PROFILE.company}`,
    `TITLE:${PROFILE.role}`,
    `TEL;TYPE=CELL:${PROFILE.phone.replace(/\s+/g, "")}`,
    `EMAIL;TYPE=INTERNET:${PROFILE.email}`,
    `ADR;TYPE=WORK:;;Bengaluru;Karnataka;;India`,
    `URL:${PROFILE.siteUrl}`,
    `NOTE:Backend Engineer | Java, Spring Boot, IBM Sterling OMS, Enterprise Systems`,
    "END:VCARD",
  ];

  const blob = new Blob([lines.join("\r\n")], { type: "text/vcard;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "Ibrahim-Pasha-J.vcf";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
