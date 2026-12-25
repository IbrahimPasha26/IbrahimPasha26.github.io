"use client";

import { Briefcase, Certificate, GraduationCap, MapPin, Sparkle } from "@phosphor-icons/react";
import { EXPERIENCE, EDUCATION, CERTIFICATIONS } from "@/lib/portfolio-data";
import { RevealSection } from "./MotionPrimitives";
import { TiltCard } from "./TiltCard";

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24 hud-divider relative py-20 md:py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-site">
        <RevealSection className="max-w-hero mb-10">
          <span className="hud-eyebrow mb-4">CHRONOLOGY // DEPLOYED</span>
          <h2 className="heading-2 text-white">
            Experience, credentials &amp;{" "}
            <span className="cyber-accent-text">foundations</span>
          </h2>
        </RevealSection>

        {/* Glowing vertical energy conduit timeline */}
        <div className="relative pl-0 md:pl-10 flex flex-col gap-6 mb-14">
          <div
            className="hidden md:block absolute left-3 top-4 bottom-4 w-[2px] rounded-full"
            style={{
              background: "linear-gradient(180deg, #10F5A0 0%, #00F0FF 50%, #8B5CF6 100%)",
              boxShadow: "0 0 14px rgba(0, 240, 255, 0.65)",
            }}
            aria-hidden="true"
          />

          {EXPERIENCE.map((item, idx) => {
            const isCurrent = idx === 0;
            return (
              <RevealSection key={item.id} delay={idx * 0.06} yOffset={24}>
                <div className="relative">
                  <span
                    className={`hidden md:flex absolute -left-[34px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#04050B] ${
                      isCurrent
                        ? "bg-cyber-emerald shadow-[0_0_16px_#10F5A0]"
                        : "bg-cyber-cyan shadow-[0_0_16px_#00F0FF]"
                    }`}
                    aria-hidden="true"
                  />

                  <article className="hud-panel hud-corners p-5 sm:p-7">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 border-b border-cyber-cyan/15">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 font-mono text-xs mb-2">
                          <Briefcase
                            size={14}
                            weight="bold"
                            className={isCurrent ? "text-cyber-emerald" : "text-cyber-cyan"}
                            aria-hidden="true"
                          />
                          <span className="text-white font-semibold">{item.company}</span>
                          {isCurrent && (
                            <span className="method-post">ACTIVE NODE</span>
                          )}
                        </div>
                        <h3 className="heading-5 text-white">{item.role}</h3>
                        {item.project && (
                          <p className="font-mono text-xs text-cyber-cyan mt-1">{item.project}</p>
                        )}
                      </div>

                      <div className="flex flex-col md:items-end gap-1.5 shrink-0">
                        <span className="term-chip">{item.period}</span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-subtle">
                          <MapPin size={12} weight="bold" className="text-cyber-cyan" aria-hidden="true" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <p className="body-6 text-ink-muted mt-4">{item.focus}</p>

                    <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                      {item.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="term-subpanel p-3.5 body-6 text-ink-secondary"
                        >
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </article>
                </div>
              </RevealSection>
            );
          })}
        </div>

        {/* Credentials & Education */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <RevealSection className="lg:col-span-7">
            <div className="flex items-center gap-2.5 mb-4">
              <Certificate size={20} weight="duotone" className="text-cyber-violet" aria-hidden="true" />
              <h3 className="heading-6 text-white font-mono uppercase tracking-wider">
                Certifications
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {CERTIFICATIONS.map((cert) => {
                const isAnthropic = cert.issuer.toLowerCase().includes("anthropic");
                return (
                  <TiltCard
                    key={cert.title}
                    maxTilt={6}
                    glareColor={isAnthropic ? "rgba(139, 92, 246, 0.25)" : "rgba(0, 240, 255, 0.16)"}
                    className={`hud-card p-5 flex flex-col justify-between gap-4 transition-colors ${
                      isAnthropic
                        ? "border-cyber-violet/50 shadow-[0_0_28px_-14px_rgba(139,92,246,0.85)]"
                        : "hover:border-cyber-cyan/35"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                          isAnthropic
                            ? "border-cyber-violet/50 bg-cyber-violet/15 text-[#DDD6FE]"
                            : "border-cyber-cyan/35 bg-cyber-cyan/10 text-cyber-cyan"
                        }`}
                      >
                        {isAnthropic && <Sparkle size={11} weight="fill" aria-hidden="true" />}
                        {cert.badge}
                      </span>
                      <span className="font-mono text-xs text-ink-subtle">{cert.year}</span>
                    </div>
                    <div>
                      <h4 className="title-3 text-white">{cert.title}</h4>
                      <p className="font-mono text-xs text-ink-muted mt-1">{cert.issuer}</p>
                    </div>
                  </TiltCard>
                );
              })}
            </div>
          </RevealSection>

          <RevealSection className="lg:col-span-5" delay={0.08}>
            <div className="flex items-center gap-2.5 mb-4">
              <GraduationCap size={20} weight="duotone" className="text-cyber-emerald" aria-hidden="true" />
              <h3 className="heading-6 text-white font-mono uppercase tracking-wider">
                Education
              </h3>
            </div>
            <div className="flex flex-col gap-3.5">
              {EDUCATION.map((edu) => (
                <TiltCard
                  key={edu.degree}
                  maxTilt={5}
                  glareColor="rgba(16, 245, 160, 0.16)"
                  className="hud-card p-5 hover:border-cyber-emerald/35 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-xs text-ink-subtle">{edu.period}</span>
                    <span className="method-post">{edu.score}</span>
                  </div>
                  <h4 className="title-3 text-white">{edu.degree}</h4>
                  <p className="caption-2 text-ink-muted mt-1">{edu.institution}</p>
                  <p className="font-mono text-[11px] text-ink-subtle mt-1">{edu.location}</p>
                </TiltCard>
              ))}
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
