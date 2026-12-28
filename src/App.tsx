import { useEffect, useState } from "react";
import { FiArrowRight, FiArrowUpRight, FiAward, FiCheck, FiDownload, FiExternalLink, FiMenu, FiX } from "react-icons/fi";
import portrait from "./images/sohail-professional-portrait.webp";
import awardMoment from "./images/cjss-award-moment.jpg";
import phoenixAward from "./images/cjss-phoenix-award.jpg";
import annualMeetSession from "./images/cjss-cag-annual-meet-session.jpg";
import annualMeetHall from "./images/cjss-cag-annual-meet-hall.jpg";
import trexAiTitleSlide from "./images/trex-ai-summit-title-slide.jpg";
import { CredentialsSection, EducationSection, SkillsSection } from "./components/ProfileDetails";
import { FlowDiagram, type FlowSpec } from "./components/FlowDiagram";
import { BrandMark } from "./components/BrandMark";
import { SmartHisCaseStudy } from "./components/SmartHisCaseStudy";
import { agentFlow, docusignFlow, ragFlow, sapBcrsFlow, trexAiFlow, zaiqaFlow } from "./diagrams";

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
      <div className="eyebrow"><span className="eyebrow-line" /> BACKEND ENGINEER · AI & LLM SYSTEMS</div>
      <h1>Mohammad<br /><em>Sohail Ahmed.</em></h1>
      <p className="hero-role">AI systems with measurable results.<br />Dependable Java and Python backends.</p>
      <p className="hero-intro">I build AI and backend services for Changi Airport Group with Python, Java, Spring Boot, and AWS. My LLM platform, TREX AI, has enriched 100,000+ products and cut manual catalogue checks by 70–80%. Three years of experience, based in Hyderabad.</p>
      <div className="hero-specialties"><span>AI AGENTS & RAG</span><i /><span>PYTHON</span><i /><span>JAVA</span><i /><span>AWS</span></div>
      <div className="hero-actions">
        <a className="button button-dark" href="#work">Explore my work <FiArrowRight aria-hidden="true" /></a>
        <a className="button button-text" href={resumeHref} download={resumeFile}>Download résumé <FiDownload aria-hidden="true" /></a>
      </div>
    </div>
    <div className="hero-visual">
      <div className="hero-image-frame"><img src={portrait} alt="Professional portrait of Mohammad Sohail Ahmed in a black suit" width="1122" height="1402" fetchPriority="high" /></div>
      <a className="hero-award-note" href="#recognition"><span aria-hidden="true">✳</span><span><strong>Best Employee Phoenix Award</strong><small>RECOGNITION · 2026</small></span><FiArrowRight aria-hidden="true" /></a>
      <div className="hero-photo-caption"><span>MOHAMMAD SOHAIL AHMED</span><span>HYDERABAD · INDIA</span></div>
      <div className="hero-accent" aria-hidden="true" />
    </div>
  </div><div className="hero-proof-strip shell"><div><span>TREX AI</span><strong>100,000+ products enriched</strong></div><div><span>CATALOGUE QA</span><strong>70–80% less manual work</strong></div><div><span>DOCUSIGN ONBOARDING</span><strong>200+ merchants onboarded</strong></div><div><span>CLIENT</span><strong>Changi Airport Group</strong></div></div></section>;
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
          <SectionHeading number="01" eyebrow="ABOUT ME" title="AI that earns its place, on solid backends." />
          <p className="large-copy">I like AI features that people can check, control, and measure.</p>
        </div>
        <div className="about-content">
          <p>At CJSS Technologies, I work on TREX, Changi Airport Group&apos;s marketplace platform. I built its AI enrichment service and its DocuSign merchant onboarding, and I lead the TREX side of Singapore&apos;s Beverage Container Return Scheme.</p>
          <p>Outside client work, I built a role-aware RAG platform, an AI support agent that needs a person to approve every refund, and SmartHIS, a multi-tenant hospital system connected to India&apos;s national health ID. I&apos;m now building Zaiqa, a platform for hotels and restaurants.</p>
        </div>
      </div>
    </div>
  </section>;
}

const trexAi = {
  metrics: [{ value: "100,000+", label: "products enriched" }, { value: "70–80%", label: "less manual catalogue QA" }],
  showcase: { title: "Showcased at the CJSS × CAG Annual Meet & AI Summit · Nov 2026", text: "Built single-handedly, then demoed live to Changi Airport Group stakeholders. Approved for extension." },
  points: [
    "Merchants get suggested names, descriptions, and attributes before they submit a product, and accept changes field by field.",
    "Operators get severity-ranked audit findings and optional fixes before they approve or reject.",
    "A multi-provider LLM router (OpenAI, Gemini, AWS Bedrock) uses rules stored in DynamoDB, so guideline changes need no redeploy.",
    "Vision-based image validation and delta enrichment mean only meaningful changes are proposed.",
  ],
  stack: ["Python", "FastAPI", "Pydantic", "DynamoDB", "S3", "OpenAI", "Google Gemini", "AWS Bedrock", "Structured JSON output", "Vision validation"],
};

const experience = [
  {
    project: "TREX — Cloud-Native Marketplace",
    summary: "Java and Spring Boot services for products, pricing, orders, merchants, and promotions.",
    achievements: [
      {
        tag: "SOLE OWNER  /  CLIENT RECOGNIZED",
        title: "DocuSign Merchant Onboarding",
        text: "Designed and delivered the digital-signature flow end to end. 200+ merchants have onboarded through pre-filled agreements.",
      },
      {
        tag: "TREX LEAD",
        title: "Beverage Container Return Scheme (BCRS)",
        text: "Lead the TREX design for Singapore's 10-cent container deposit across all Changi merchants, from requirements to the end-to-end business demo.",
      },
    ],
    diagram: { caption: "DOCUSIGN MERCHANT ONBOARDING  /  SYSTEM FLOW", spec: docusignFlow },
    details: [
      "Build and maintain Spring Boot microservices and REST and GraphQL APIs on AWS Lambda, AppSync, ECS, and DynamoDB.",
      "Trace production defects and bottlenecks with Datadog and Dynatrace, after evaluating both in a hands-on proof of concept.",
      "Write JUnit and Mockito tests, validate biweekly releases, and mentor junior engineers through code reviews.",
      "Integrate TREX with SAP Commerce Cloud and Okta authentication.",
    ],
    stack: "JAVA  /  SPRING BOOT  /  GRAPHQL  /  AWS  /  DYNAMODB  /  DOCUSIGN",
  },
  {
    project: "iShopChangi — E-commerce on SAP Commerce Cloud",
    summary: "The storefront backend that TREX feeds with catalog, pricing, promotions, and orders.",
    achievements: [],
    diagram: { caption: "TREX ↔ SAP COMMERCE  /  BCRS DEPOSIT FLOW", spec: sapBcrsFlow },
    details: [
      "Build OCC APIs, custom extensions, and populators and converters from business requirements.",
      "Built automatic deposit refunds, the Master Sales Report, receipts, and emails for BCRS.",
    ],
    stack: "JAVA  /  SAP COMMERCE CLOUD  /  OCC  /  SOLR  /  IMPEX  /  FLEXIBLESEARCH",
  },
];

function Experience() {
  return <section className="experience-section section-pad" id="experience">
    <div className="shell">
      <div className="experience-top">
        <SectionHeading number="02" eyebrow="EXPERIENCE" title="Built for the real world." />
      </div>
      <div className="employer-overview">
        <span className="experience-number">01</span>
        <div><p className="experience-client">CJSS TECHNOLOGIES · HYDERABAD</p><h3>Software Engineer</h3></div>
        <strong>JAN 2024 — PRESENT</strong>
      </div>
      <div className="project-phases">
        <article className="project-phase">
          <div className="project-phase-heading"><span>CHANGI AIRPORT GROUP / 01</span><span>AI & INNOVATION</span></div>
          <h4>TREX AI — Product Catalogue Enrichment</h4>
          <p className="experience-summary">An LLM service that improves and audits product listings, with people making the final decision.</p>
          <div className="innovation-metrics" aria-label="TREX AI impact">{trexAi.metrics.map((metric) => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>
          <p className="innovation-showcase"><FiAward aria-hidden="true" /><span><strong>{trexAi.showcase.title}</strong>{trexAi.showcase.text}</span></p>
          <figure className="flow-figure"><figcaption>TREX AI  /  SYSTEM FLOW</figcaption><FlowDiagram spec={trexAiFlow} /></figure>
          <ul>{trexAi.points.map((point) => <li key={point}>{point}</li>)}</ul>
          <figure className="innovation-slide"><img src={trexAiTitleSlide} alt="Title slide of the TREX AI presentation: smarter product listings, built into TREX, with context in, relevant suggestions out, and people staying in control" width="1200" height="619" loading="lazy" /><figcaption>TITLE SLIDE FROM THE AI SUMMIT PRESENTATION</figcaption></figure>
          <div className="work-card-bottom">{trexAi.stack.map((item) => <span key={item}>{item}</span>)}</div>
        </article>
        {experience.map((role, index) => <article className="project-phase" key={role.project}>
          <div className="project-phase-heading"><span>CHANGI AIRPORT GROUP / 0{index + 2}</span></div>
          <h4>{role.project}</h4><p className="experience-summary">{role.summary}</p>
          {role.achievements.length > 0 && <div className="project-achievements" aria-label="Key achievements">{role.achievements.map((item) => <div key={item.title}>
            <span>{item.tag}</span><strong>{item.title}</strong><p>{item.text}</p>
          </div>)}</div>}
          <figure className="flow-figure"><figcaption>{role.diagram.caption}</figcaption><FlowDiagram spec={role.diagram.spec} /></figure>
          <ul>{role.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
          <p className="experience-stack">{role.stack}</p>
        </article>)}
      </div>
    </div>
  </section>;
}

const work = {
  rag: {
    number: "01",
    label: "INDEPENDENT PROJECT  /  APPLIED AI",
    title: "Role-Aware RAG Platform",
    description: "A document assistant that answers only from what your role is allowed to read. HR uploads a file and chooses the roles. Each question is then answered from those documents, with its source.",
    detail: "The role comes from a signed token, and the filter runs inside the vector search, so restricted text never reaches the model. It reads PDF, Word, PowerPoint, Excel, scans, and text in pictures. It runs on free local models and supports Gemini.",
    tools: ["SPRING BOOT", "FASTAPI", "QDRANT", "HYBRID SEARCH", "RERANKING", "OCR", "JWT", "GITHUB ACTIONS"],
    results: [
      { value: "95%", label: "right passage in the top 5 · 500 questions, 456 pages" },
      { value: "0", label: "restricted passages returned in 6,700 checked" },
      { value: "98%", label: "of words read correctly from poor scans" },
      { value: "0.36 s", label: "typical search time on 456 pages" },
    ],
    repo: "https://github.com/sohailahmedmohammad01/role-aware-rag",
    video: { file: "role-aware-rag-demo", seconds: 49, label: "Demo: an employee is refused a salary range, and HR gets the answer" },
    system: "system-01",
    spec: ragFlow,
    footer: "Role-filtered search · Cited answers · Warns or refuses on weak matches",
  },
  agent: {
    number: "02",
    label: "INDEPENDENT PROJECT  /  AI AGENTS",
    title: "AI Order Support Agent",
    description: "An AI agent for a made-up online shop. It answers order questions and prepares refunds. The AI can only ask for a refund: Java code applies the policy and sets the amount, and a person approves it.",
    detail: "The customer comes from a signed token, so the AI can't open someone else's orders, and it has no tool for approving or paying. A second check compares each refund request with the customer's own words, and every reply is compared with the database. It runs on a free local model.",
    tools: ["PYTHON", "LANGGRAPH", "MCP", "FASTAPI", "SPRING BOOT", "SPRING AI", "OLLAMA", "GITHUB ACTIONS"],
    results: [
      { value: "39 / 50", label: "unseen test requests passed, with every failure documented" },
      { value: "0", label: "refunds paid without a person in those 50 requests" },
      { value: "0", label: "other customers' orders shown in those 50 requests" },
      { value: "14 → 2", label: "misleading replies to 20 new trick messages, after the reply check" },
    ],
    repo: "https://github.com/sohailahmedmohammad01/order-support-agent",
    video: { file: "order-support-agent-demo", seconds: 51, label: "Demo: a trick message fails, then a person approves a real refund" },
    system: "system-01",
    spec: agentFlow,
    footer: "Policy in code · Person approves · Every reply checked",
  },
  zaiqa: {
    number: "04",
    label: "BUILDING NOW  /  HOSPITALITY SAAS",
    title: "Zaiqa",
    description: "One system for hotels and restaurants: rooms, orders, housekeeping, inventory, billing, and reporting across branches.",
    detail: "A Spring Boot modular monolith of 14 modules with boundaries verified by Spring Modulith, branch-scoped access across seven roles, and a React interface.",
    tools: ["JAVA 21", "SPRING BOOT", "SPRING MODULITH", "POSTGRESQL", "REACT"],
    system: "system-featured",
    spec: zaiqaFlow,
    footer: "Modular · Multi-branch · Role-scoped",
  },
};

type Project = {
  number: string;
  label: string;
  title: string;
  description: string;
  detail: string;
  tools: string[];
  system: string;
  spec: FlowSpec;
  footer: string;
  results?: { value: string; label: string }[];
  repo?: string;
  video?: { file: string; seconds: number; label: string };
};

function WorkCard({ project }: { project: Project }) {
  const body = <div className="work-card-body">
    <h3>{project.title}</h3><p>{project.description}</p><p className="work-detail">{project.detail}</p>
    {project.repo && <a className="work-repo" href={project.repo} target="_blank" rel="noreferrer">View code and test results on GitHub <FiExternalLink aria-hidden="true" /></a>}
  </div>;
  return <article className="work-card work-card-featured">
    <div className="work-card-top"><span>{project.label}</span><span className="work-card-number">{project.number}</span></div>
    <div className={"project-system " + project.system}>
      <span className="system-label">SYSTEM FLOW</span>
      <FlowDiagram spec={project.spec} className="system-diagram" />
      <div className="system-footer"><FiCheck aria-hidden="true" />{project.footer}</div>
    </div>
    {project.results ? <div className="his-intro work-intro">{body}
      <ul className="his-highlights" aria-label={`${project.title} results`}>{project.results.map((result) => <li key={result.label}><strong>{result.value}</strong><span>{result.label}</span></li>)}</ul>
    </div> : body}
    {project.video && <figure className="work-video">
      <figcaption><strong>{project.video.label}</strong><span>{project.video.seconds} seconds, captions, no sound</span></figcaption>
      <video controls playsInline preload="none" width="1920" height="1080" aria-label={project.video.label} poster={`${import.meta.env.BASE_URL}videos/${project.video.file}.webp`} src={`${import.meta.env.BASE_URL}videos/${project.video.file}.mp4`} />
    </figure>}
    <div className="work-card-bottom">{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
  </article>;
}

function Work() {
  return <section className="work-section section-pad" id="work">
    <div className="shell">
      <div className="work-top"><SectionHeading number="03" eyebrow="SELECTED WORK" title="Ideas into architecture." /><span className="work-count">FOUR SELECTED PROJECTS</span></div>
      <div className="work-grid">
        <WorkCard project={work.rag} />
        <WorkCard project={work.agent} />
        <SmartHisCaseStudy />
        <WorkCard project={work.zaiqa} />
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
        <p>It reflects the guidance and trust of the leaders, mentors, and teammates I&apos;ve learned from.</p>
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
    <div className="footer-fine"><span suppressHydrationWarning>© {new Date().getFullYear()} MOHAMMAD SOHAIL AHMED</span><span>DESIGNED WITH INTENTION · BUILT TO LAST</span><a href="#top">BACK TO TOP ↑</a></div>
  </div></footer>;
}

export default function App() {
  return <div className="site-page"><a className="skip-link" href="#about">Skip to content</a><Header /><main><Hero /><About /><Experience /><Work /><SkillsSection /><EducationSection /><CredentialsSection /><Recognition /></main><Contact /></div>;
}
