import { useEffect, useState } from "react";
import { FiArrowDown, FiArrowRight, FiArrowUpRight, FiAward, FiCheck, FiCpu, FiDownload, FiExternalLink, FiMenu, FiX } from "react-icons/fi";
import portrait from "./images/sohail-professional-portrait.webp";
import awardMoment from "./images/cjss-award-moment.jpg";
import phoenixAward from "./images/cjss-phoenix-award.jpg";
import annualMeetSession from "./images/cjss-cag-annual-meet-session.jpg";
import annualMeetHall from "./images/cjss-cag-annual-meet-hall.jpg";
import trexAiTitleSlide from "./images/trex-ai-summit-title-slide.jpg";
import { CredentialsSection, EducationSection, SkillsSection } from "./components/ProfileDetails";
import { FlowDiagram } from "./components/FlowDiagram";
import { BrandMark } from "./components/BrandMark";
import { SmartHisCaseStudy } from "./components/SmartHisCaseStudy";
import { docusignFlow, ragFlow, releaseFlow, sapBcrsFlow, trexAiFlow, zaiqaFlow } from "./diagrams";

const resumeFile = "Mohammad_Sohail_Ahmed_Resume.pdf";
const resumeHref = `${import.meta.env.BASE_URL}docs/${resumeFile}`;

const navigation = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Credentials", href: "#credentials" },
  { label: "Recognition", href: "#recognition" },
  { label: "Contact", href: "#contact" },
];

function useActiveSection() {
  const [active, setActive] = useState("");
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sections = ["#top", ...navigation.map((item) => item.href)].map((href) => document.querySelector(href)).filter((el): el is Element => el !== null);
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id === "top" ? "" : "#" + entry.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return active;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection();
  useEffect(() => {
    if (!menuOpen) return;
    const closeMenu = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", closeMenu);
    return () => window.removeEventListener("keydown", closeMenu);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="header-inner shell">
        <a className="wordmark" href="#top" aria-label="Mohammad Sohail Ahmed, back to top">
          <BrandMark />
          <span className="wordmark-name">Mohammad Sohail Ahmed</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => <a key={item.href} href={item.href} className={active === item.href ? "is-active" : undefined} aria-current={active === item.href ? "location" : undefined}>{item.label}</a>)}
        </nav>
        <a className="header-contact" href="mailto:sohailahmed.mohammad01@gmail.com">Get in touch</a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>
      {menuOpen && <nav className="mobile-nav" id="mobile-menu" aria-label="Mobile navigation">
        {navigation.map((item) => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}<FiArrowRight aria-hidden="true" /></a>)}
        <a href={resumeHref} download={resumeFile} onClick={() => setMenuOpen(false)}>Download résumé <FiDownload aria-hidden="true" /></a>
      </nav>}
    </header>
  );
}

function Hero() {
  return <section className="hero-section" id="top"><div className="hero shell">
    <div className="hero-copy">
      <div className="eyebrow"><span className="eyebrow-line" /> CORE JAVA · BACKEND SOFTWARE ENGINEER</div>
      <h1>Mohammad<br /><em>Sohail Ahmed.</em></h1>
      <p className="hero-role">Engineering dependable systems.<br />Exploring intelligent possibilities.</p>
      <p className="hero-intro">Core Java and Spring Boot engineer with three years of building web applications and REST / GraphQL web services for Changi Airport Group — from design and testing to performance tuning and production support. Based in Hyderabad, with hands-on experience in RAG and multi-agent AI systems.</p>
      <div className="hero-specialties"><span>CORE JAVA</span><i /><span>WEB SERVICES</span><i /><span>AVIATION DOMAIN</span><i /><span>APPLIED AI</span></div>
      <div className="hero-actions">
        <a className="button button-dark" href="#work">Explore my work <FiArrowRight aria-hidden="true" /></a>
        <a className="button button-text" href={resumeHref} download={resumeFile}>Download résumé <FiDownload aria-hidden="true" /></a>
      </div>
      <a className="scroll-cue" href="#about"><FiArrowDown aria-hidden="true" /> DISCOVER MY JOURNEY</a>
    </div>
    <div className="hero-visual">
      <div className="hero-image-frame"><img src={portrait} alt="Professional portrait of Mohammad Sohail Ahmed in a black suit" width="1122" height="1402" fetchPriority="high" /></div>
      <a className="hero-award-note" href="#recognition"><span aria-hidden="true">✳</span><span><strong>Best Employee Phoenix Award</strong><small>RECOGNITION · 2026</small></span><FiArrowRight aria-hidden="true" /></a>
      <div className="hero-photo-caption"><span>MOHAMMAD SOHAIL AHMED</span><span>HYDERABAD · INDIA</span></div>
      <div className="hero-accent" aria-hidden="true" />
    </div>
  </div><div className="hero-proof-strip shell"><div><span>CURRENTLY</span><strong>Software Engineer at CJSS</strong></div><div><span>AVIATION DOMAIN</span><strong>Changi Airport Group</strong></div><div><span>CORE STACK</span><strong>Java · Spring Boot · SQL</strong></div><div><span>RECOGNIZED FOR</span><strong className="proof-award"><FiAward aria-hidden="true" />AI Innovation & Client Recognition</strong></div></div></section>;
}

function SectionHeading({ number, eyebrow, title, copy }: { number: string; eyebrow: string; title: string; copy?: string }) {
  return <div className="section-heading">
    <div className="section-index"><span>{number}</span><span>{eyebrow}</span></div>
    <h2>{title}</h2>
    {copy && <p>{copy}</p>}
  </div>;
}

function About() {
  return <section className="about-section section-pad" id="about">
    <div className="shell">
      <div className="about-grid">
        <div className="about-intro">
          <SectionHeading number="01" eyebrow="ABOUT ME" title="Thoughtful engineering. Tangible impact." />
          <p className="large-copy">I work at the intersection of robust backend architecture and useful new ideas.</p>
        </div>
        <div className="about-content">
          <p>At CJSS Technologies, I build and support TREX, Changi Airport Group&apos;s cloud-native marketplace platform. My work spans Java and Spring Boot services, AWS workflows, the TREX–SAP Commerce Cloud integration for iShopChangi, DocuSign Merchant Onboarding, and the details that keep production systems reliable.</p>
          <p>Outside client delivery, I built SmartHIS, a multi-tenant hospital information system integrated with India&apos;s Ayushman Bharat Digital Mission (ABHA), with WhatsApp appointment notifications and a GitHub Actions release pipeline. I&apos;m now building Zaiqa, a hospitality operations platform, and exploring applied AI through retrieval-augmented generation, vector search, and multi-agent systems. I value clear thinking, careful execution, and the people who make great work possible.</p>
          <div className="about-principles" aria-label="Areas of focus">
            <div><span>01 / BUILD</span><strong>Backend systems</strong><small>Clear APIs and resilient services.</small></div>
            <div><span>02 / DELIVER</span><strong>Integrations at scale</strong><small>From requirements to production support.</small></div>
            <div><span>03 / EXPLORE</span><strong>Applied AI</strong><small>Grounded, useful intelligent workflows.</small></div>
          </div>
        </div>
      </div>
    </div>
  </section>;
}

const experience = [
  {
    period: "JAN 2024 — PRESENT",
    project: "TREX — Cloud-Native Marketplace Platform for iShopChangi",
    summary: "Developing and supporting cloud-native backend services for products, pricing, orders, merchants, contracts, users, and promotions.",
    achievements: [
      {
        tag: "TREX LEAD",
        title: "Beverage Container Return Scheme (BCRS)",
        text: "Leading TREX-side design and development of Singapore's Beverage Container Return Scheme — a 10-cent refundable deposit on every eligible beverage, wine, and pharmacy container across all Changi merchants. I own the full TREX implementation (product setup, approval flow, bulk upload, gift-with-purchase handling, and order payment details) and built the SAP Commerce side of refunds, reports, receipts, and emails. Gathered requirements with the business team and presented the end-to-end demo, from product setup to refund and reporting, which was well received.",
      },
      {
        tag: "SOLE OWNER  /  CLIENT RECOGNIZED",
        title: "DocuSign Merchant Onboarding",
        text: "Single-handedly designed, integrated, and delivered the DocuSign digital-signature flow end to end. 200+ merchants have onboarded to TREX through digitized merchant agreements with pre-populated terms and values — recognized by Changi Airport Group.",
      },
      {
        tag: "PROOF OF CONCEPT",
        title: "Observability platform selection",
        text: "Evaluated Datadog and Dynatrace through a hands-on POC and recommended the platform for simpler, centralized application logging and monitoring.",
      },
    ],
    diagrams: [{ caption: "DOCUSIGN MERCHANT ONBOARDING  /  SYSTEM FLOW", spec: docusignFlow }],
    release: true,
    innovation: {
      tag: "AI & INNOVATION  /  AI MICROSERVICE",
      title: "TREX AI — Product Catalogue Enrichment Platform",
      subtitle: "An AI microservice with merchant and operator product workflows.",
      metrics: [{ value: "100,000+", label: "products enriched" }, { value: "70–80%", label: "less manual catalogue QA" }],
      showcase: { title: "Showcased at the CJSS × CAG Annual Meet & AI Summit · Nov 2026", text: "Built single-handedly, then presented and demoed live to Changi Airport Group business stakeholders and the PMO. Approved for extension." },
      spec: trexAiFlow,
      points: [
        "Designed and delivered an AI-driven product enrichment flow that helps merchants improve catalogue content (names, descriptions, category attributes) before create/update, with human-in-the-loop review and field-level acceptance.",
        "Built an operator AI audit and approval path that surfaces severity-ranked review findings and optional fixes before approve/reject, cutting manual catalogue QA effort by 70–80%.",
        "Implemented a multi-provider LLM router (OpenAI, Gemini, AWS Bedrock) with runtime-selectable live agents, persona-specific prompts (merchant vs operator), and DynamoDB-backed rules, so guideline changes need no redeploy.",
        "Added vision-based image validation, optional web search enrichment, configurable suggestion sources, and delta enrichment so only meaningful field changes are proposed.",
        "Integrated enrichment into the existing product UX through a shared preview/diff modal, GraphQL create/update/status mutations, and admin configuration for attributes, agent access, and suggestion modes.",
      ],
      stackGroups: [
        { label: "AI SERVICE", items: ["Python", "FastAPI", "Uvicorn", "Pydantic", "Boto3", "DynamoDB", "S3"] },
        { label: "LLM & VISION", items: ["OpenAI", "Google Gemini", "AWS Bedrock (Claude Haiku)", "Structured JSON output", "Vision validation", "Confidence scoring"] },
      ],
    },
    details: [
      "Integrated TREX with SAP Commerce Cloud for iShopChangi, covering catalog synchronization, pricing, promotions, and order data exchange.",
      "Built and maintained Java and Spring Boot microservices, REST and GraphQL APIs, and marketplace business logic.",
      "Worked with AWS Lambda, AppSync, ECS, and DynamoDB to support cloud-native services and system integrations.",
      "Resolved production defects across backend services, integrations, and database operations.",
      "Troubleshot backend and database bottlenecks using Datadog and Dynatrace and supported performance optimization.",
      "Wrote JUnit and Mockito tests, supported regression testing, and validated releases before production.",
      "Deliver in two-week Agile sprints tracked in Jira, with requirements and release notes in Confluence and biweekly releases promoted DEV → QA → business sign-off → PROD.",
    ],
    stack: "JAVA  /  SPRING BOOT  /  AWS  /  DYNAMODB  /  SAP COMMERCE CLOUD  /  DOCUSIGN  /  GRAPHQL  /  PYTHON  /  FASTAPI  /  LLMS",
  },
  {
    period: "JAN 2024 — PRESENT",
    project: "iShopChangi (ISC) — E-commerce on SAP Commerce Cloud",
    summary: "Building and supporting the SAP Commerce Cloud storefront backend that TREX powers — catalog, pricing, promotions, checkout, and orders.",
    achievements: [],
    diagrams: [{ caption: "TREX ↔ SAP COMMERCE  /  BCRS DEPOSIT FLOW", spec: sapBcrsFlow }],
    details: [
      "Build OCC APIs, custom extensions, items.xml models, and populators/converters from business requirements.",
      "Built the BCRS refund, report, receipt, and email changes: automatic deposit refunds, the Master Sales Report, receipts and delivery order slips.",
      "Work with FlexibleSearch, ImpEx, Solr, CronJobs, catalog synchronization, and Backoffice.",
      "Troubleshoot cross-layer incidents between TREX and SAP Commerce and validate releases.",
    ],
    stack: "JAVA  /  SPRING  /  SAP COMMERCE CLOUD  /  OCC  /  SOLR  /  IMPEX  /  FLEXIBLESEARCH",
  },
];

function Experience() {
  return <section className="experience-section section-pad" id="experience">
    <div className="shell">
      <div className="experience-top">
        <SectionHeading number="02" eyebrow="EXPERIENCE" title="Built for the real world." copy="From the first design discussion to production support, I focus on systems that are clear, resilient, and ready to scale." />
      </div>
      <div className="employer-overview">
        <span className="experience-number">01</span>
        <div><p className="experience-client">CJSS TECHNOLOGIES · HYDERABAD</p><h3>Software Engineer</h3></div>
        <strong>JAN 2024 — PRESENT</strong>
      </div>
      <div className="project-phases">
        {experience.map((role, index) => <article className="project-phase" key={role.project}>
          <div className="project-phase-heading"><span>CHANGI AIRPORT GROUP / 0{index + 1}</span><span>{role.period}</span></div>
          <h4>{role.project}</h4><p className="experience-summary">{role.summary}</p>
          {role.achievements.length > 0 && <div className="project-achievements" aria-label="Key achievements">{role.achievements.map((item) => <div key={item.title}>
            <span>{item.tag}</span><strong>{item.title}</strong><p>{item.text}</p>
          </div>)}</div>}
          {role.diagrams.map((diagram) => <figure className="flow-figure" key={diagram.caption}><figcaption>{diagram.caption}</figcaption><FlowDiagram spec={diagram.spec} /></figure>)}
          {role.innovation && <div className="project-innovation" aria-label="AI and innovation">
            <div className="innovation-head"><span><FiCpu aria-hidden="true" />{role.innovation.tag}</span></div>
            <strong>{role.innovation.title}</strong>
            <p className="innovation-subtitle">{role.innovation.subtitle}</p>
            <div className="innovation-metrics" aria-label="TREX AI impact">{role.innovation.metrics.map((metric) => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>
            <p className="innovation-showcase"><FiAward aria-hidden="true" /><span><strong>{role.innovation.showcase.title}</strong>{role.innovation.showcase.text}</span></p>
            <figure className="innovation-slide"><img src={trexAiTitleSlide} alt="Title slide of the TREX AI presentation: smarter product listings, built into TREX, with context in, relevant suggestions out, and people staying in control" width="1200" height="619" loading="lazy" /><figcaption>TREX AI  /  TITLE SLIDE FROM THE AI SUMMIT PRESENTATION</figcaption></figure>
            <FlowDiagram spec={role.innovation.spec} className="innovation-flow" />
            <ul className="innovation-points">{role.innovation.points.map((point) => <li key={point}>{point}</li>)}</ul>
            <div className="innovation-stack">{role.innovation.stackGroups.map((group) => <div key={group.label}>
              <span>{group.label}</span><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>)}</div>
          </div>}
          <ul>{role.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
          {role.release && <figure className="flow-figure flow-figure-release"><figcaption>RELEASE FLOW  /  BIWEEKLY, AGILE</figcaption><FlowDiagram spec={releaseFlow} /></figure>}
          <p className="experience-stack">{role.stack}</p>
        </article>)}
      </div>
    </div>
  </section>;
}

const work = [
  {
    number: "01",
    label: "BUILDING NOW  /  HOSPITALITY SAAS",
    title: "Zaiqa",
    description: "A multi-site hospitality operations platform that runs hotel PMS and restaurant operations — rooms, stays, folios, menus, orders, tables, housekeeping, inventory, billing, and reporting — from one system.",
    detail: "A Spring Boot modular monolith with 14 domain modules whose boundaries are verified by Spring Modulith, branch-scoped JWT and RBAC across seven roles, Flyway-managed PostgreSQL, and a React and TypeScript operations UI.",
    tools: ["JAVA 21", "SPRING BOOT", "SPRING MODULITH", "POSTGRESQL", "REACT"],
    system: "system-featured",
    spec: zaiqaFlow,
    tone: "dark",
    footer: "Modular · Multi-branch · Role-scoped",
    featured: true,
  },
  {
    number: "03",
    label: "INDEPENDENT PROJECT  /  APPLIED AI",
    title: "Multi-Agent RAG Platform",
    description: "An AI assistant architecture that connects document ingestion, embeddings, semantic retrieval, and grounded response generation across specialized agents.",
    detail: "Built with Spring Boot and FastAPI, using Gemini, Qdrant vector search, metadata filtering, and role-based access control.",
    tools: ["SPRING BOOT", "FASTAPI", "QDRANT", "GEMINI"],
    system: "system-01",
    spec: ragFlow,
    tone: "dark",
    footer: "Context-aware · Access-controlled",
    featured: true,
  },
];

function WorkCard({ project }: { project: (typeof work)[number] }) {
  return <article className={"work-card" + (project.featured ? " work-card-featured" : "")}>
    <div className="work-card-top"><span>{project.label}</span><span className="work-card-number">{project.number}</span></div>
    <div className={"project-system " + project.system}>
      <span className="system-label">SYSTEM FLOW</span>
      <FlowDiagram spec={project.spec} tone={project.tone as "dark" | "light"} className="system-diagram" />
      <div className="system-footer"><FiCheck aria-hidden="true" />{project.footer}</div>
    </div>
    <div className="work-card-body"><h3>{project.title}</h3><p>{project.description}</p><p className="work-detail">{project.detail}</p></div>
    <div className="work-card-bottom">{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
  </article>;
}

function Work() {
  return <section className="work-section section-pad" id="work">
    <div className="shell">
      <div className="work-top"><SectionHeading number="03" eyebrow="SELECTED WORK" title="Ideas into architecture." copy="Systems that connect careful engineering with practical problems — from hospitality operations and national-scale healthcare integration to intelligent retrieval." /><span className="work-count">THREE SELECTED PROJECTS</span></div>
      <div className="work-grid">
        <WorkCard project={work[0]} />
        <SmartHisCaseStudy />
        <WorkCard project={work[1]} />
      </div>
    </div>
  </section>;
}

function Recognition() {
  return <section className="recognition-section section-pad" id="recognition">
    <div className="shell recognition-grid">
      <div className="recognition-copy">
        <SectionHeading number="07" eyebrow="RECOGNITION" title="A moment of gratitude. A reason to aim higher." />
        <div className="award-line"><span className="award-star">✳</span><span>BEST EMPLOYEE PHOENIX AWARD <i /> 2026</span></div>
        <p className="recognition-lead">Alhamdulillah — I&apos;m grateful to receive Best Employee recognition at CJSS Technologies for my contribution to AI innovation and client projects.</p>
        <p>The award reflects the guidance, trust, and collaboration of the leadership, managers, mentors, and teammates I&apos;ve learned from. Every challenge and review has helped me grow as an engineer.</p>
        <p>It motivates me to keep experimenting, learning, and creating meaningful impact for CJSS and its clients.</p>
        <div className="recognition-contributions"><span>CLIENT DELIVERY</span><span>TREX AI</span><span>DOCUSIGN INTEGRATION</span><span>RAG SOLUTIONS</span><span>MULTI-AGENT ORCHESTRATION</span></div>
        <div className="client-recognition"><span className="mini-label">CLIENT RECOGNITION · CHANGI AIRPORT GROUP</span><h3>DocuSign Merchant Onboarding</h3><p>Recognized by Changi Airport Group for single-handedly delivering the DocuSign digital-signature onboarding flow for TREX, which has onboarded 200+ merchants through digitized, pre-populated merchant agreements.</p></div>
        <div className="client-recognition"><span className="mini-label">CLIENT RECOGNITION · CJSS × CAG ANNUAL MEET & AI SUMMIT · NOV 2026</span><h3>TREX AI — approved for extension</h3><p>Presented the TREX AI implementation journey, which I built single-handedly, at the CJSS × Changi Airport Group Annual Meet & AI Summit. I demoed it live to business stakeholders and the PMO. The work was well received, and CAG approved extending TREX AI.</p></div>
        <a className="text-link award-certificate-link" href={phoenixAward} target="_blank" rel="noreferrer">View award & certificate <FiArrowUpRight aria-hidden="true" /></a>
        <div className="award-credit">MOHAMMAD SOHAIL AHMED <span>·</span> CJSS TECHNOLOGIES</div>
      </div>
      <div className="recognition-photos">
        <figure className="award-main-photo"><img src={phoenixAward} alt="CJSS Technologies Phoenix Award and certificate of excellence awarded to Mohammad Sohail Ahmed" loading="lazy" /><figcaption>BEST EMPLOYEE PHOENIX AWARD · 2026</figcaption></figure>
        <figure className="award-moment-photo"><div className="award-moment-crop"><img src={awardMoment} alt="Mohammad Sohail Ahmed receiving the CJSS recognition award with colleagues" loading="lazy" /></div><figcaption>A SHARED MOMENT AT CJSS</figcaption></figure>
      </div>
    </div>
    <div className="shell annual-meet">
      <div className="annual-meet-head"><span>CJSS × CAG ANNUAL MEET & AI SUMMIT · NOV 2026</span><i /></div>
      <div className="annual-meet-photos">
        <figure><img src={annualMeetSession} alt="A presentation in progress at the CJSS and Changi Airport Group Annual Meet and AI Summit, seen from the back of the hall" width="1200" height="800" loading="lazy" /><figcaption>A SESSION IN PROGRESS</figcaption></figure>
        <figure><img src={annualMeetHall} alt="Everyone attending the CJSS and Changi Airport Group Annual Meet and AI Summit, gathered in the event hall" width="1200" height="800" loading="lazy" /><figcaption>THE FULL ANNUAL MEET</figcaption></figure>
      </div>
    </div>
  </section>;
}

function Contact() {
  return <footer className="contact-section" id="contact"><div className="shell">
    <div className="contact-top"><span>08 / LET&apos;S CONNECT</span><span>HAVE AN IDEA OR OPPORTUNITY?</span></div>
    <h2>Let&apos;s build something <em>meaningful.</em></h2>
    <a className="contact-email" href="mailto:sohailahmed.mohammad01@gmail.com">sohailahmed.mohammad01@gmail.com <FiArrowRight aria-hidden="true" /></a>
    <div className="contact-bottom"><div><a href="https://www.linkedin.com/in/mohammad-sohail-ahmed/" target="_blank" rel="noreferrer">LinkedIn <FiExternalLink aria-hidden="true" /></a><a href="https://github.com/sohailahmedmohammad01" target="_blank" rel="noreferrer">GitHub <FiExternalLink aria-hidden="true" /></a><a href="tel:+918106637318">+91 81066 37318 <FiArrowRight aria-hidden="true" /></a><a href={resumeHref} download={resumeFile}>Download résumé <FiDownload aria-hidden="true" /></a></div><span>HYDERABAD, INDIA</span></div>
    <div className="footer-fine"><span>© {new Date().getFullYear()} MOHAMMAD SOHAIL AHMED</span><span>DESIGNED WITH INTENTION · BUILT TO LAST</span><a href="#top">BACK TO TOP ↑</a></div>
  </div></footer>;
}

export default function App() {
  return <div className="site-page"><a className="skip-link" href="#about">Skip to content</a><Header /><main><Hero /><About /><Experience /><Work /><SkillsSection /><EducationSection /><CredentialsSection /><Recognition /></main><Contact /></div>;
}
