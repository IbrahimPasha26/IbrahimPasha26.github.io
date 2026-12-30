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
    <div className="min-h-screen bg-base text-txt-secondary px-4 sm:px-6 py-10 sm:py-12 print:bg-white print:text-black print:p-0">
      <div className="mx-auto max-w-[820px]">
        <div className="no-print flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8">
          <Link href="/" className="btn-secondary-sm">
            <ArrowLeft size={14} weight="regular" aria-hidden="true" />
            Back to portfolio
          </Link>
          <PrintButton />
        </div>

        <article className="bento-card p-6 sm:p-11 print:border-0 print:bg-white print:shadow-none print:p-4">
          <header className="pb-6 border-b border-line print:border-neutral-300">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-txt-primary print:text-black">
              {PROFILE.name}
            </h1>
            <p className="text-sm sm:text-base text-txt-secondary mt-2 print:text-neutral-700">
              {PROFILE.role} · Java, Spring Boot, IBM Sterling OMS, Enterprise Systems
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 meta-mono print:text-neutral-600">
              <span>{PROFILE.city}</span>
              <a href={`mailto:${PROFILE.email}`} className="hover:text-txt-primary print:text-black break-all">
                {PROFILE.email}
              </a>
              <a href={PROFILE.phoneHref} className="hover:text-txt-primary print:text-black">
                {PROFILE.phone}
              </a>
            </div>
          </header>

          <section className="py-6 border-b border-line print:border-neutral-300">
            <h2 className="meta-mono mb-2.5 print:text-black">Summary</h2>
            <p className="text-sm leading-6 text-txt-secondary print:text-neutral-800">
              Backend focused Software Engineer Analyst at Capgemini with production experience in IBM Sterling Order Management System (OMS) for the HPI Galaxy project. Experienced in monitoring end to end order lifecycle workflows, validating inventory feeds, resolving real time incidents, and coordinating across frontend and SAP teams. Strong foundation in Java, Spring Boot, RESTful APIs, SQL, IBM DB2, MySQL, and MongoDB.
            </p>
          </section>

          <section className="py-6 border-b border-line print:border-neutral-300">
            <h2 className="meta-mono mb-4 print:text-black">Experience</h2>
            <div className="flex flex-col gap-6">
              {EXPERIENCE.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-medium text-txt-primary print:text-black">
                      {item.company}
                    </h3>
                    <span className="meta-mono print:text-neutral-600">{item.period}</span>
                  </div>
                  <p className="text-sm text-txt-secondary mt-0.5 print:text-neutral-800">
                    {item.role} {item.project ? `· ${item.project}` : ""}
                  </p>
                  <ul className="mt-2.5 flex flex-col gap-1.5 list-disc pl-5 text-sm leading-6 text-txt-secondary print:text-neutral-700">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="py-6 border-b border-line print:border-neutral-300">
            <h2 className="meta-mono mb-4 print:text-black">Projects</h2>
            <div className="flex flex-col gap-4">
              {PROJECTS.filter((p) => p.id !== "hpi-galaxy-oms").map((project) => (
                <div key={project.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-medium text-txt-primary print:text-black">
                      {project.title}
                    </h3>
                    <span className="meta-mono print:text-neutral-600">{project.period}</span>
                  </div>
                  <p className="text-sm leading-6 text-txt-secondary mt-1 print:text-neutral-700">
                    {project.summary}
                  </p>
                  <p className="meta-mono mt-1 print:text-neutral-600">
                    {project.stack.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="py-6 border-b border-line print:border-neutral-300">
            <h2 className="meta-mono mb-3 print:text-black">Skills</h2>
            <div className="flex flex-col gap-2">
              {TOOL_GROUPS.map((group) => (
                <p key={group.category} className="text-sm leading-6 text-txt-secondary print:text-neutral-700">
                  <span className="text-txt-primary font-medium print:text-black">
                    {group.category}:{" "}
                  </span>
                  {group.items.join(", ")}
                </p>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6">
            <section>
              <h2 className="meta-mono mb-3 print:text-black">Education</h2>
              <div className="flex flex-col gap-3.5">
                {EDUCATION.map((edu) => (
                  <div key={edu.degree}>
                    <h3 className="text-sm font-medium text-txt-primary print:text-black">
                      {edu.degree}
                    </h3>
                    <p className="text-xs text-txt-secondary print:text-neutral-700">
                      {edu.institution} · {edu.period}
                    </p>
                    <p className="meta-mono print:text-neutral-600">{edu.score}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="meta-mono mb-3 print:text-black">Certifications</h2>
              <div className="flex flex-col gap-3.5">
                {CERTIFICATIONS.map((cert) => (
                  <div key={cert.title}>
                    <h3 className="text-sm font-medium text-txt-primary print:text-black">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-txt-secondary print:text-neutral-700">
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
