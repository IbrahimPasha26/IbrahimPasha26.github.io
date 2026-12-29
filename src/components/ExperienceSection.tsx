"use client";

import { EXPERIENCE, EDUCATION, CERTIFICATIONS } from "@/lib/portfolio-data";
import { RevealSection } from "./MotionPrimitives";

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-16 bg-paper py-24 sm:py-28 px-6">
      <div className="mx-auto max-w-site">
        <RevealSection className="max-w-prose mb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
            <p className="meta-label">Experience</p>
          </div>
          <h2 className="editorial-section">Work history and credentials</h2>
        </RevealSection>

        {/* Two-column editorial ledger */}
        <RevealSection className="rule-t divide-y divide-ink-rule">
          {EXPERIENCE.map((item, idx) => (
            <article
              key={item.id}
              className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8"
            >
              <div className="lg:col-span-4 flex flex-col gap-1.5">
                <div className="flex items-center gap-2.5">
                  <span className="meta-label text-ink">{item.period}</span>
                  {idx === 0 && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-signal">
                      <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
                      Current
                    </span>
                  )}
                </div>
                <div className="text-[14px] text-ink-muted">{item.location}</div>
              </div>

              <div className="lg:col-span-8">
                <h3 className="font-serif text-[28px] leading-[32px] font-normal tracking-[-0.015em] text-ink">
                  {item.role}
                </h3>
                <p className="text-[15px] text-ink-secondary mt-1.5">
                  {item.company}
                  {item.project ? ` · ${item.project}` : ""}
                </p>

                <ul className="mt-5 flex flex-col gap-2.5">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="text-[14px] leading-[22px] text-ink-secondary flex items-start gap-3"
                    >
                      <span
                        className="mt-2.5 h-px w-3 bg-ink-ruleStrong shrink-0"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </RevealSection>

        {/* Certifications & Education ledger */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <RevealSection className="lg:col-span-7">
            <p className="meta-label mb-4">Certifications</p>
            <div className="rule-t rule-b divide-y divide-ink-rule">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                >
                  <div>
                    <h4 className="text-[15px] font-medium text-ink">
                      {cert.title}
                    </h4>
                    <p className="text-[13px] text-ink-muted mt-0.5">{cert.issuer}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 meta-label">
                    <span className={cert.year === "2026" ? "text-signal" : "text-ink-muted"}>
                      {cert.badge}
                    </span>
                    <span className="text-ink">{cert.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </RevealSection>

          <RevealSection className="lg:col-span-5" delay={0.05}>
            <p className="meta-label mb-4">Education</p>
            <div className="rule-t rule-b divide-y divide-ink-rule">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="py-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="text-[15px] font-medium text-ink">
                      {edu.degree}
                    </h4>
                    <span className="meta-label text-ink shrink-0">{edu.score}</span>
                  </div>
                  <p className="text-[13px] text-ink-secondary mt-1">{edu.institution}</p>
                  <p className="meta-label mt-1">
                    {edu.location} · {edu.period}
                  </p>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
