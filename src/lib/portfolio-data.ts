export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  organization: string;
  role: string;
  period: string;
  status: string;
  metricLabel: string;
  metricValue: string;
  summary: string;
  problem: string;
  solution: string;
  architecture: {
    step: string;
    detail: string;
  }[];
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  availabilityNote: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  project?: string;
  location: string;
  period: string;
  focus: string;
  bullets: string[];
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  score: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
  badge: string;
}

export interface CapabilityTab {
  id: string;
  label: string;
  title: string;
  description: string;
  skills: string[];
  codeTitle: string;
  codeLanguage: string;
  codeSnippet: string;
}

export interface OrderStage {
  id: string;
  code: string;
  label: string;
  system: string;
  normalNote: string;
  incidentTitle: string;
  incidentCause: string;
  resolutionStep: string;
}

export const PROFILE = {
  name: "Ibrahim Pasha J",
  firstName: "Ibrahim",
  role: "Software Engineer Analyst",
  company: "Capgemini",
  city: "Bengaluru, India",
  email: "ibrahimpasha.j26@gmail.com",
  phone: "+91 7975055697",
  phoneHref: "tel:+917975055697",
  availability: "Open to freelance, collaborations, and backend roles",
  hoursNote: "Bengaluru IST and US business hours",
  githubUrl: "https://github.com/IbrahimPasha26",
  linkedinUrl: "", // Add your LinkedIn profile URL here when ready
  siteUrl: "https://ibrahimpasha26.github.io",
  formEndpoint: "", // Optional free Web3Forms or Formspree endpoint
};

export const ORDER_STAGES: OrderStage[] = [
  {
    id: "created",
    code: "01",
    label: "Order captured",
    system: "Frontend / API",
    normalNote: "Payload validated and assigned a unique order number.",
    incidentTitle: "Schema mismatch on intake",
    incidentCause: "Malformed address attribute blocked initial creation.",
    resolutionStep: "Reproduced payload with Postman and aligned validation contract with frontend.",
  },
  {
    id: "inventory",
    code: "02",
    label: "Inventory feed",
    system: "IBM Sterling OMS",
    normalNote: "Available stock synced and reserved across fulfillment nodes.",
    incidentTitle: "Stale inventory feed",
    incidentCause: "Delayed feed batch caused stock count drift during peak window.",
    resolutionStep: "Audited feed queue, verified node counts, and triggered safe resync.",
  },
  {
    id: "sap",
    code: "03",
    label: "SAP handoff",
    system: "OMS to SAP",
    normalNote: "Enterprise integration message acknowledged by downstream ERP.",
    incidentTitle: "Stuck integration message",
    incidentCause: "Order halted waiting for SAP confirmation callback.",
    resolutionStep: "Isolated correlation ID, coordinated with SAP team, and cleared message replay.",
  },
  {
    id: "fulfillment",
    code: "04",
    label: "Fulfillment",
    system: "Warehouse / OMS",
    normalNote: "Release, pick, and pack transitions verified on schedule.",
    incidentTitle: "Unresolved hold state",
    incidentCause: "Business rule placed order on manual verification hold.",
    resolutionStep: "Reviewed hold condition with operations and restored expected progression.",
  },
  {
    id: "settled",
    code: "05",
    label: "Closed cleanly",
    system: "End to end",
    normalNote: "Order lifecycle completed with audit trail intact.",
    incidentTitle: "Post incident verification",
    incidentCause: "Confirmed zero duplicate lines or dangling status flags.",
    resolutionStep: "Documented root cause, updated ticket notes, and monitored next feed cycle.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "hpi-galaxy-oms",
    code: "SYS 01",
    title: "HPI Galaxy OMS operations",
    subtitle: "Enterprise order lifecycle and production support",
    organization: "Capgemini",
    role: "Software Engineer Analyst",
    period: "Oct 2025 to Present",
    status: "Production",
    metricLabel: "Coverage window",
    metricValue: "US hours",
    summary:
      "Supporting IBM Sterling Order Management System backend operations for HPI Galaxy, monitoring order lifecycles, validating inventory feeds, and coordinating cross system incident resolution.",
    problem:
      "High volume enterprise order pipelines depend on tight synchronization between frontend storefronts, IBM Sterling OMS, and SAP. Even a single stale inventory feed or stalled callback can freeze downstream fulfillment.",
    solution:
      "Monitor end to end order status transitions, inspect stuck orders and inventory feeds daily, isolate integration faults quickly, and coordinate fixes across frontend and SAP engineering teams.",
    architecture: [
      { step: "Signal detection", detail: "Track live production tickets, stuck order alerts, and inventory feed exceptions." },
      { step: "Root cause tracing", detail: "Audit order lifecycle states across IBM Sterling OMS tables and integration logs." },
      { step: "Cross team resolution", detail: "Collaborate with frontend and SAP teams to restore clean processing workflows." },
      { step: "Continuity logging", detail: "Document incident timelines and verification checks to protect recurring stability." },
    ],
    highlights: [
      "Monitored end to end order lifecycle progression from intake through downstream fulfillment.",
      "Validated inventory feed accuracy so OMS maintained trustworthy stock availability.",
      "Investigated stuck orders and coordinated timely resolution with frontend and SAP teams.",
      "Sustained enterprise operations across US business hours with structured issue tracking.",
    ],
    stack: ["IBM Sterling OMS", "IBM DB2", "SAP Integration", "SQL", "Incident Management", "Agile"],
    availabilityNote: "Internal enterprise system. Architecture summary shared without confidential assets.",
  },
  {
    id: "rural-vocational-platform",
    code: "SYS 02",
    title: "Rural vocational training platform",
    subtitle: "Full stack learning operations for KSCST",
    organization: "Karnataka State Council for Science and Technology",
    role: "Software Engineer Intern",
    period: "May 2025 to Oct 2025",
    status: "Delivered",
    metricLabel: "Designed capacity",
    metricValue: "500+ users",
    summary:
      "Built a full stack vocational training platform using Java, Spring Boot, React, and MongoDB with dedicated Admin, Trainer, and Trainee modules plus automated certificate generation.",
    problem:
      "Vocational programs needed one structured system where administrators, trainers, and trainees could manage enrollment, track learning progress, and issue verifiable certificates without manual spreadsheets.",
    solution:
      "Developed modular Spring Boot REST APIs backed by purpose built MongoDB schemas, paired with a React interface for each role and an automated certificate generation flow delivered across Agile sprints.",
    architecture: [
      { step: "Role APIs", detail: "Separate REST endpoints governing Admin, Trainer, and Trainee workflows." },
      { step: "MongoDB modeling", detail: "Document schemas structured for module progress tracking and analytics queries." },
      { step: "Certificate engine", detail: "Automated generation flow triggered after trainees meet completion criteria." },
      { step: "React workspace", detail: "Clean browser interface connecting all three roles over REST." },
    ],
    highlights: [
      "Designed and implemented REST APIs for Admin, Trainer, and Trainee application modules.",
      "Architected MongoDB schemas focused on progress tracking and course analytics.",
      "Contributed automated certificate generation to eliminate manual issuing overhead.",
      "Delivered features iteratively inside Agile development sprints.",
    ],
    stack: ["Java", "Spring Boot", "React.js", "MongoDB", "RESTful APIs", "Agile"],
    availabilityNote: "Institutional internship project. Live deployment link available on request.",
  },
  {
    id: "tender-booking-system",
    code: "SYS 03",
    title: "Tender booking management system",
    subtitle: "Role based access control with JWT and Spring Security",
    organization: "Independent build",
    role: "Backend and Web Developer",
    period: "Aug 2024 to Dec 2024",
    status: "Completed",
    metricLabel: "Unauthorized logins",
    metricValue: "30% lower",
    summary:
      "Engineered a secure web application for tender booking using Java, Spring Boot, and MySQL, enforcing stateless JWT authentication and Spring Security access policies.",
    problem:
      "Tender workflows handle sensitive submissions where weak session management or missing route guards expose records to unauthorized access.",
    solution:
      "Implemented stateless JWT verification filters inside Spring Security, strict role scoped endpoints over MySQL persistence, and responsive HTML, CSS, and JavaScript interfaces.",
    architecture: [
      { step: "Auth gateway", detail: "Spring Security filter chain validating signed JWT tokens on every request." },
      { step: "Access policy", detail: "Route level authorization ensuring callers only touch permitted tender records." },
      { step: "Relational store", detail: "Normalized MySQL schema keeping tender submissions auditable and consistent." },
      { step: "Responsive UI", detail: "Lightweight browser client built with clean HTML, CSS, and JavaScript." },
    ],
    highlights: [
      "Implemented JWT based authentication and Spring Security for strict access control.",
      "Reduced unauthorized login attempts by 30% through tightened authentication checks.",
      "Built responsive interfaces connecting directly to Spring Boot REST controllers.",
    ],
    stack: ["Java", "Spring Boot", "Spring Security", "JWT", "MySQL", "JavaScript"],
    availabilityNote: "Source repository link can be shared on request or linked once added.",
  },
  {
    id: "alumninexus",
    code: "SYS 04",
    title: "AlumniNexus portal",
    subtitle: "High speed Spring Boot alumni interaction platform",
    organization: "Academic engineering build",
    role: "Backend Developer",
    period: "Jan 2024 to May 2024",
    status: "Completed",
    metricLabel: "Lighthouse score",
    metricValue: "90+",
    summary:
      "Developed an alumni interaction and data management portal powered by Spring Boot and MySQL, with tuned Hibernate queries achieving a 90+ Lighthouse performance score.",
    problem:
      "Community portals degrade quickly when unoptimized ORM queries trigger repeated round trips and slow payload rendering.",
    solution:
      "Built structured Spring Boot backend modules for alumni records and interactions, then profiled and optimized Hibernate query paths against MySQL to keep pages fast and responsive.",
    architecture: [
      { step: "Service layer", detail: "Clean Spring Boot controllers separating interaction logic from persistence." },
      { step: "Query tuning", detail: "Optimized Hibernate fetching strategies to reduce redundant MySQL reads." },
      { step: "Fast delivery", detail: "Lean frontend payloads verified to exceed a 90+ Lighthouse score." },
    ],
    highlights: [
      "Implemented core backend capabilities for alumni interactions and profile data.",
      "Optimized Hibernate queries to improve MySQL database response times.",
      "Verified frontend and API responsiveness at a 90+ Lighthouse performance score.",
    ],
    stack: ["Java", "Spring Boot", "Hibernate", "JPA", "MySQL", "Performance"],
    availabilityNote: "Code walkthrough and repository link available on request.",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "capgemini",
    company: "Capgemini",
    role: "Software Engineer Analyst",
    project: "HPI Galaxy | IBM Sterling OMS Backend Production Support",
    location: "Bengaluru",
    period: "Oct 2025 to Present",
    focus: "Enterprise order lifecycle operations, inventory feeds, and cross system incident resolution.",
    bullets: [
      "Support IBM Sterling Order Management System backend operations for the HPI Galaxy project during US business hours.",
      "Monitor end to end order lifecycle activities and validate inventory feeds to keep order data accurate across systems.",
      "Handle real time production incidents, investigate stuck orders, and coordinate fixes across frontend and SAP teams.",
      "Execute daily incident analysis, structured issue tracking, and resolution checks to protect business continuity.",
    ],
  },
  {
    id: "kscst",
    company: "Karnataka State Council for Science and Technology",
    role: "Software Engineer Intern (Full Stack)",
    location: "Bengaluru",
    period: "May 2025 to Oct 2025",
    focus: "Full stack rural vocational training platform built with Java, Spring Boot, React, and MongoDB.",
    bullets: [
      "Built REST APIs for Admin, Trainer, and Trainee modules on a platform designed for 500+ users.",
      "Designed MongoDB schemas powering training progress tracking and analytics views.",
      "Contributed automated certificate generation functionality and shipped features in Agile sprints.",
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    field: "Computer Applications",
    institution: "New Horizon College of Engineering",
    location: "Bengaluru",
    period: "2023 to 2025",
    score: "CGPA 8.46",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    field: "Computer Applications",
    institution: "Government First Grade College",
    location: "Bengaluru",
    period: "2019 to 2022",
    score: "CGPA 8.76",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Claude Certified Developer (Foundations)",
    issuer: "Anthropic",
    year: "2026",
    badge: "AI Engineering",
  },
  {
    title: "Claude Certified Associate (Foundations)",
    issuer: "Anthropic",
    year: "2026",
    badge: "AI Foundations",
  },
  {
    title: "The Joy of Computing using Python",
    issuer: "IIT Madras (NPTEL)",
    year: "2024",
    badge: "Python",
  },
  {
    title: "Data Structures and Advanced DSA",
    issuer: "Infosys Foundation",
    year: "2024",
    badge: "Algorithms",
  },
];

export const CAPABILITY_TABS: CapabilityTab[] = [
  {
    id: "oms",
    label: "Sterling OMS",
    title: "Enterprise order systems that stay moving",
    description:
      "Production focus on IBM Sterling OMS order lifecycles, inventory feed checks, stuck order triage, and cross system troubleshooting alongside frontend and SAP teams.",
    skills: [
      "IBM Sterling OMS",
      "Order Lifecycle Management",
      "Inventory Feed Monitoring",
      "Incident Management",
      "Enterprise Integration",
      "Production Troubleshooting",
    ],
    codeTitle: "oms-triage-checklist.sql",
    codeLanguage: "SQL",
    codeSnippet: `-- Inspect orders stalled between inventory lock and SAP handoff
SELECT o.order_no,
       o.order_status,
       o.hold_flag,
       o.modifyts
FROM   yfs_order_header o
WHERE  o.order_status IN ('1100', '1500', '3200')
  AND  o.hold_flag = 'Y'
ORDER  BY o.modifyts ASC;`,
  },
  {
    id: "backend",
    label: "Spring Boot",
    title: "Clean APIs engineered for real workloads",
    description:
      "Core Java and Spring Boot architecture covering modular REST APIs, clear validation contracts, Hibernate and JPA persistence, and microservice fundamentals.",
    skills: [
      "Java (Core and J2EE)",
      "Spring Boot",
      "RESTful APIs",
      "Hibernate and JPA",
      "Microservices",
      "OOP Design",
    ],
    codeTitle: "TrainingController.java",
    codeLanguage: "Java",
    codeSnippet: `@RestController
@RequestMapping("/api/v1/trainees")
public class TrainingController {

  private final TrainingService service;

  @GetMapping("/{id}/progress")
  public ResponseEntity<ProgressView> progress(@PathVariable String id) {
    return ResponseEntity.ok(service.getProgressSnapshot(id));
  }
}`,
  },
  {
    id: "security",
    label: "Security and JWT",
    title: "Stateless authentication with explicit boundaries",
    description:
      "Hands on experience securing Spring Boot endpoints with JWT verification filters, Spring Security route rules, and defensive input validation.",
    skills: [
      "JWT Authentication",
      "Spring Security",
      "Role Based Access",
      "JUnit",
      "Selenium",
      "Postman",
    ],
    codeTitle: "SecurityConfig.java",
    codeLanguage: "Java",
    codeSnippet: `http
  .csrf(AbstractHttpConfigurer::disable)
  .sessionManagement(s -> s
    .sessionCreationPolicy(SessionCreationPolicy.STATELESS))
  .authorizeHttpRequests(auth -> auth
    .requestMatchers("/api/auth/**").permitAll()
    .requestMatchers("/api/tenders/**").hasRole("BIDDER")
    .anyRequest().authenticated())
  .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);`,
  },
  {
    id: "data",
    label: "Data and tooling",
    title: "Relational precision and flexible documents",
    description:
      "Practical database work across IBM DB2, MySQL, and MongoDB paired with disciplined Git, Maven, Jenkins, Docker, and CI/CD delivery habits.",
    skills: [
      "IBM DB2",
      "MySQL",
      "MongoDB",
      "Docker",
      "Jenkins",
      "Git and GitHub",
      "Maven",
      "React.js",
    ],
    codeTitle: "AlumniRepository.java",
    codeLanguage: "Java",
    codeSnippet: `// Avoid repeated N+1 queries on alumni feed lookups
@Query("""
  SELECT DISTINCT a
  FROM Alumni a
  LEFT JOIN FETCH a.interactions
  WHERE a.graduationYear = :year
""")
List<Alumni> findByYearWithInteractions(@Param("year") int year);`,
  },
];

export const TOOL_GROUPS = [
  {
    category: "Languages",
    items: ["Java (Core and J2EE)", "SQL", "Python", "JavaScript"],
  },
  {
    category: "Backend and APIs",
    items: ["Spring Boot", "RESTful APIs", "Hibernate", "JPA", "Microservices", "JWT Authentication"],
  },
  {
    category: "Enterprise systems",
    items: ["IBM Sterling OMS", "Order Lifecycle", "Inventory Feeds", "SAP Coordination", "Incident Triage"],
  },
  {
    category: "Data and delivery",
    items: ["IBM DB2", "MySQL", "MongoDB", "Docker", "Jenkins", "Maven", "Git", "GitHub", "Postman"],
  },
  {
    category: "Frontend and QA",
    items: ["React.js", "HTML5", "CSS3", "JUnit", "Selenium", "Agile Scrum", "CI/CD"],
  },
];

export const FAQS = [
  {
    question: "What kind of work are you open to right now?",
    answer:
      "I am open to freelance backend development, system integration collaborations, consulting around Java and Spring Boot APIs, and full time backend or enterprise systems engineering opportunities.",
  },
  {
    question: "Which time zones do you work across?",
    answer:
      "I am based in Bengaluru, India (IST) and currently support enterprise IBM Sterling OMS production operations during US business hours, so overlapping with teams in India, Europe, or North America is familiar territory.",
  },
  {
    question: "How do you approach a stalled production order or API failure?",
    answer:
      "I start by pinning down the exact lifecycle state and recent feed history, reproduce or trace the payload across logs and database tables, isolate whether the fault sits in frontend, OMS, or SAP, and drive verified recovery with clear documentation.",
  },
  {
    question: "Can you build both backend services and usable interfaces?",
    answer:
      "Yes. My core strength is backend engineering in Java, Spring Boot, SQL, DB2, MySQL, and MongoDB, and I also ship clean React, HTML, CSS, and JavaScript interfaces when a project needs end to end delivery.",
  },
  {
    question: "How quickly do you respond to project inquiries?",
    answer:
      "Send a brief message through the contact form or email ibrahimpasha.j26@gmail.com with your timeline and scope. I reply within one business day.",
  },
  {
    question: "Are source code links and internal case studies available?",
    answer:
      "Enterprise Capgemini work is summarized strictly at a non confidential process level. Code walkthroughs and repositories for independent and academic builds can be shared during conversations.",
  },
];
