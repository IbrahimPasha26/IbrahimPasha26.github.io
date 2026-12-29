"use client";

import { EXPERIENCE, EDUCATION, CERTIFICATIONS } from "@/lib/portfolio-data";
import { RevealSection } from "./MotionPrimitives";

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-20 hairline-t py-20 sm:py-24 px-6">
      <div className="mx-auto max-w-site">
        <RevealSection className="max-w-prose mb-12">
          <p className="meta mb-3">Experience</p>
          <h2 className="section-title">Work history and credentials</h2>
        </RevealSection>

        {/* Quiet two-column editorial timeline */}
        <RevealSection className="hairline-t divide-y divide-line">
          {EXPERIENCE.map((item, idx) => (
            <article
              key={item.id}
              className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8"
            >
              <div className="lg:col-span-4 flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="meta">{item.period}</span>
                  {idx === 0 && (
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-mono text-status-ok">
                      <span className="h-1.5 w-1.5 rounded-full bg-status-ok" aria-hidden="true" />
                      Current
                    </span>
                  )}
                </div>
                <div className="text-[14px] text-ink-secondary">{item.location}</div>
              </div>

              <div className="lg:col-span-8">
                <h3 className="text-[20px] leading-[26px] font-medium text-ink-primary">
                  {item.role}
                </h3>
                <p className="text-[15px] text-ink-secondary mt-1">
                  {item.company}
                  {item.project ? ` · ${item.project}` : ""}
                </p>

                <ul className="mt-4 flex flex-col gap-2">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="body-sm text-ink-secondary flex items-start gap-2.5"
                    >
                      <span
                        className="mt-2 h-1 w-1 rounded-full bg-ink-muted shrink-0"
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

        {/* Certifications & Education — quiet aligned ledger */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <RevealSection className="lg:col-span-7">
            <p className="meta mb-4">Certifications</p>
            <div className="hairline-t hairline-b divide-y divide-line">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                >
                  <div>
                    <h4 className="text-[15px] font-medium text-ink-primary">
                      {cert.title}
                    </h4>
                    <p className="text-[13px] text-ink-muted mt-0.5">{cert.issuer}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 meta">
                    <span>{cert.badge}</span>
                    <span>{cert.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </RevealSection>

          <RevealSection className="lg:col-span-5" delay={0.05}>
            <p className="meta mb-4">Education</p>
            <div className="hairline-t hairline-b divide-y divide-line">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="py-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="text-[15px] font-medium text-ink-primary">
                      {edu.degree}
                    </h4>
                    <span className="meta text-ink-primary shrink-0">{edu.score}</span>
                  </div>
                  <p className="text-[13px] text-ink-secondary mt-1">{edu.institution}</p>
                  <p className="meta mt-1">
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
