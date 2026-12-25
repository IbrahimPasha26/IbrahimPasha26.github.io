import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  TOOL_GROUPS,
} from "@/lib/portfolio-data";
import { PrintButton } from "@/components/PrintButton";

export const metadata: Metadata = {
  title: "Resume",
  description: "Printable resume of Ibrahim Pasha J, Software Engineer Analyst at Capgemini.",
};

export default function ResumePage() {
  return (
    <div className="min-h-screen text-ink-secondary px-4 sm:px-6 py-12 print:bg-white print:text-black print:p-0">
      <div className="mx-auto max-w-[820px]">
        <div className="no-print flex flex-wrap items-center justify-between gap-4 mb-8">
          <Link
            href="/"
            className="btn-secondary button-sm"
          >
            <ArrowLeft size={16} weight="bold" aria-hidden="true" />
            Back to portfolio
          </Link>
          <PrintButton />
        </div>

        <article className="term-panel p-6 sm:p-10 print:border-0 print:bg-white print:p-4">
          <header className="pb-6 border-b border-stroke-subtle print:border-neutral-300">
            <h1 className="heading-3 text-ink-primary print:text-black">{PROFILE.name}</h1>
            <p className="body-2 text-ink-secondary mt-2 print:text-neutral-700">
              {PROFILE.role} · Java, Spring Boot, IBM Sterling OMS, Enterprise Systems
            </p>
            <div className="mt-3 flex flex-wrap gap-4 caption-2 text-ink-muted font-mono print:text-neutral-600">
              <span>{PROFILE.city}</span>
              <a href={`mailto:${PROFILE.email}`} className="hover:text-ink-primary print:text-black">
                {PROFILE.email}
              </a>
              <a href={PROFILE.phoneHref} className="hover:text-ink-primary print:text-black">
                {PROFILE.phone}
              </a>
            </div>
          </header>

          <section className="py-6 border-b border-stroke-subtle print:border-neutral-300">
            <h2 className="title-3 text-ink-primary mb-2 print:text-black">Summary</h2>
            <p className="body-6 text-ink-secondary print:text-neutral-800">
              Backend focused Software Engineer Analyst at Capgemini with production experience in IBM Sterling Order Management System (OMS) for the HPI Galaxy project. Experienced in monitoring end to end order lifecycle workflows, validating inventory feeds, resolving real time incidents, and coordinating across frontend and SAP teams. Strong foundation in Java, Spring Boot, RESTful APIs, SQL, IBM DB2, MySQL, and MongoDB.
            </p>
          </section>

          <section className="py-6 border-b border-stroke-subtle print:border-neutral-300">
            <h2 className="title-3 text-ink-primary mb-4 print:text-black">Experience</h2>
            <div className="flex flex-col gap-6">
              {EXPERIENCE.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="title-2 text-ink-primary print:text-black">{item.company}</h3>
                    <span className="font-mono text-xs text-ink-muted print:text-neutral-600">
                      {item.period}
                    </span>
                  </div>
                  <p className="body-5 text-ink-secondary mt-1 print:text-neutral-800">
                    {item.role} {item.project ? `· ${item.project}` : ""}
                  </p>
                  <ul className="mt-2 flex flex-col gap-2 list-disc pl-6 body-6 text-ink-muted print:text-neutral-700">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="py-6 border-b border-stroke-subtle print:border-neutral-300">
            <h2 className="title-3 text-ink-primary mb-4 print:text-black">Projects</h2>
            <div className="flex flex-col gap-4">
              {PROJECTS.filter((p) => p.id !== "hpi-galaxy-oms").map((project) => (
                <div key={project.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="title-3 text-ink-primary print:text-black">{project.title}</h3>
                    <span className="font-mono text-xs text-ink-muted print:text-neutral-600">
                      {project.period}
                    </span>
                  </div>
                  <p className="body-6 text-ink-muted mt-1 print:text-neutral-700">
                    {project.summary}
                  </p>
                  <p className="caption-5 text-ink-subtle mt-1 font-mono print:text-neutral-600">
                    Stack: {project.stack.join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="py-6 border-b border-stroke-subtle print:border-neutral-300">
            <h2 className="title-3 text-ink-primary mb-3 print:text-black">Skills</h2>
            <div className="flex flex-col gap-2">
              {TOOL_GROUPS.map((group) => (
                <p key={group.category} className="body-6 text-ink-muted print:text-neutral-700">
                  <span className="text-ink-primary font-medium print:text-black">
                    {group.category}:{" "}
                  </span>
                  {group.items.join(", ")}
                </p>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
            <section>
              <h2 className="title-3 text-ink-primary mb-3 print:text-black">Education</h2>
              <div className="flex flex-col gap-3">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree}>
                    <h3 className="title-4 text-ink-primary print:text-black">{edu.degree}</h3>
                    <p className="caption-2 text-ink-muted print:text-neutral-700">
                      {edu.institution} · {edu.period}
                    </p>
                    <p className="caption-5 text-ink-subtle font-mono print:text-neutral-600">
                      {edu.score}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="title-3 text-ink-primary mb-3 print:text-black">Certifications</h2>
              <div className="flex flex-col gap-3">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.title}>
                    <h3 className="title-4 text-ink-primary print:text-black">{cert.title}</h3>
                    <p className="caption-2 text-ink-muted print:text-neutral-700">
                      {cert.issuer} · {cert.year}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
