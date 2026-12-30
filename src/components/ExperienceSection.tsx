"use client";

import { EXPERIENCE, EDUCATION, CERTIFICATIONS } from "@/lib/portfolio-data";
import { RevealSection } from "./MotionPrimitives";

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-20 border-t border-line bg-base-deep py-24 sm:py-32 px-4 sm:px-6">
      <div className="mx-auto max-w-site">
        <RevealSection className="max-w-prose mb-10 sm:mb-12">
          <p className="meta-mono mb-4"><span className="text-accent">03 /</span> Experience</p>
          <h2 className="section-heading">Work history and credentials</h2>
        </RevealSection>

        <RevealSection className="border-t border-line divide-y divide-line">
          {EXPERIENCE.map((item, idx) => (
            <article
              key={item.id}
              className="py-7 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8"
            >
              <div className="lg:col-span-4 flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-mono text-xs text-txt-primary tabular-nums">
                    {item.period}
                  </span>
                  {idx === 0 && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-sem-ok/25 bg-sem-ok/10 px-2 py-0.5 font-mono text-[11px] text-sem-ok">
                      <span className="h-1.5 w-1.5 rounded-full bg-sem-ok" aria-hidden="true" />
                      Current
                    </span>
                  )}
                </div>
                <div className="text-xs sm:text-sm text-txt-muted">{item.location}</div>
              </div>

              <div className="lg:col-span-8">
                <h3 className="text-lg sm:text-xl font-medium tracking-[-0.015em] text-txt-primary">
                  {item.role}
                </h3>
                <p className="text-sm text-txt-secondary mt-1">
                  {item.company}
                  {item.project ? ` · ${item.project}` : ""}
                </p>

                <ul className="mt-4 flex flex-col gap-2">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="text-sm leading-6 text-txt-secondary flex items-start gap-3"
                    >
                      <span
                        className="mt-2.5 h-px w-3 bg-line-bright shrink-0"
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

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6">
          <RevealSection className="lg:col-span-7 border-t border-line pt-5">
            <p className="meta-mono mb-5">Certifications</p>
            <div className="divide-y divide-line">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-4"
                >
                  <div>
                    <h4 className="text-sm font-medium text-txt-primary">
                      {cert.title}
                    </h4>
                    <p className="text-xs text-txt-muted mt-0.5">{cert.issuer}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0 meta-mono">
                    <span className={cert.year === "2026" ? "text-accent-soft" : "text-txt-muted"}>
                      {cert.badge}
                    </span>
                    <span className="text-txt-primary">{cert.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </RevealSection>

          <RevealSection className="lg:col-span-5 border-t border-line pt-5" delay={0.05}>
            <p className="meta-mono mb-5">Education</p>
            <div className="divide-y divide-line">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-baseline justify-between gap-3">
                    <h4 className="text-sm font-medium text-txt-primary">
                      {edu.degree}
                    </h4>
                    <span className="font-mono text-xs text-sem-ok shrink-0 tabular-nums">
                      {edu.score}
                    </span>
                  </div>
                  <p className="text-xs text-txt-secondary mt-1">{edu.institution}</p>
                  <p className="meta-mono mt-1">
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
