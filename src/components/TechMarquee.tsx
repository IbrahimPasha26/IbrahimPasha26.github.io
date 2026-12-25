"use client";

const STACK_ITEMS = [
  "Java (Core & J2EE)",
  "Spring Boot",
  "IBM Sterling OMS",
  "RESTful APIs",
  "Hibernate & JPA",
  "Spring Security & JWT",
  "IBM DB2",
  "MySQL",
  "MongoDB",
  "Docker",
  "Jenkins CI/CD",
  "React.js",
  "Python",
  "Postman",
  "Anthropic Claude Certified",
];

export function TechMarquee() {
  const doubled = [...STACK_ITEMS, ...STACK_ITEMS];

  return (
    <div
      className="group relative overflow-hidden border-y border-cyber-cyan/15 bg-[#050816]/75 py-3.5 backdrop-blur-md"
      aria-label="Core engineering technologies"
    >
      {/* Edge fades */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#04050B] to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#04050B] to-transparent"
        aria-hidden="true"
      />

      <div className="flex w-max gap-3 animate-marquee group-hover:[animation-play-state:paused]">
        {doubled.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 font-mono text-xs text-ink-secondary whitespace-nowrap transition-colors hover:border-cyber-cyan/45 hover:text-cyber-cyan"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                idx % 3 === 0
                  ? "bg-cyber-cyan"
                  : idx % 3 === 1
                    ? "bg-cyber-violet"
                    : "bg-cyber-emerald"
              }`}
              aria-hidden="true"
            />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
