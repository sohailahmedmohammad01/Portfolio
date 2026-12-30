import { useEffect, useState, type ReactNode } from "react";
import { FiArrowRight, FiArrowUpRight, FiAward, FiBriefcase, FiCheck, FiChevronDown, FiCode, FiCpu, FiDownload, FiLayers, FiMapPin, FiMessageSquare, FiExternalLink, FiMenu, FiX } from "react-icons/fi";
import portrait from "./images/sohail-professional-portrait.webp";
import awardMoment from "./images/cjss-award-moment.jpg";
import phoenixAward from "./images/cjss-phoenix-award.jpg";
import annualMeetSession from "./images/cjss-cag-annual-meet-session.jpg";
import annualMeetHall from "./images/cjss-cag-annual-meet-hall.jpg";
import trexAiTitleSlide from "./images/trex-ai-summit-title-slide.jpg";
import { CredentialCards, SkillsSection } from "./components/ProfileDetails";
import { FlowDiagram, type FlowSpec } from "./components/FlowDiagram";
import { BrandMark } from "./components/BrandMark";
import { SmartHisCaseStudy } from "./components/SmartHisCaseStudy";
import { agentFlow, docusignFlow, platformFlow, ragFlow, sapBcrsFlow, trexAiFlow } from "./diagrams";

const resumeFile = "Mohammad_Sohail_Ahmed_Resume.pdf";
const resumeHref = `${import.meta.env.BASE_URL}docs/${resumeFile}`;

const navigation = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Background", href: "#background" },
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

const highlights = [
  { value: "100,000+", label: "products enriched with AI" },
  { value: "70–80%", label: "less manual checking" },
  { value: "200+", label: "merchants onboarded" },
  { value: "BCRS lead", label: "TREX design for Singapore's deposit scheme" },
];

function Hero() {
  return <section className="hero-section" id="top"><div className="hero shell">
    <div className="hero-copy">
      <h1>Mohammad <em>Sohail Ahmed</em></h1>
      <p className="hero-title">Software Engineer &<br />AI Backend Developer</p>
      <p className="hero-intro">I build dependable Java systems and add AI that saves people real work. At CJSS Technologies, I do both for Changi Airport Group in Singapore.</p>
      <ul className="hero-facts" aria-label="At a glance">
        <li><FiBriefcase aria-hidden="true" />3 years of experience</li>
        <li><FiMapPin aria-hidden="true" />Hyderabad, India</li>
      </ul>
      <ul className="hero-tools" aria-label="Main skills">{["Java", "Spring Boot", "React", "Python", "AWS", "RAG & AI agents"].map((tool) => <li key={tool}>{tool}</li>)}</ul>
      <div className="hero-actions">
        <a className="button button-dark" href={resumeHref} download={resumeFile}>Download résumé <FiDownload aria-hidden="true" /></a>
        <a className="button button-outline" href="#work">See my work <FiArrowRight aria-hidden="true" /></a>
      </div>
    </div>
    <div className="hero-visual">
      <div className="hero-image-frame"><img src={portrait} alt="Professional portrait of Mohammad Sohail Ahmed in a black suit" width="1122" height="1402" fetchPriority="high" /></div>
      <a className="hero-award-note" href="#recognition"><span aria-hidden="true">✳</span><span><strong>Best Employee Phoenix Award</strong><small>CJSS TECHNOLOGIES · 2026</small></span><FiArrowRight aria-hidden="true" /></a>
      <div className="hero-accent" aria-hidden="true" />
    </div>
  </div><ul className="hero-numbers shell" aria-label="Main results">{highlights.map((item) => <li key={item.label}><strong>{item.value}</strong><span>{item.label}</span></li>)}</ul></section>;
}

function SectionHeading({ number, eyebrow, title, copy }: { number: string; eyebrow: string; title: string; copy?: string }) {
  return <div className="section-heading">
    <div className="section-index"><span>{number}</span><span>{eyebrow}</span></div>
    <h2>{title}</h2>
    {copy && <p>{copy}</p>}
  </div>;
}

function More({ label, children }: { label: string; children: ReactNode }) {
  return <details className="more"><summary>{label}<FiChevronDown aria-hidden="true" /></summary><div className="more-body">{children}</div></details>;
}

const path = [
  { icon: FiCode, when: "THE FOUNDATION", title: "Java backends", text: "Spring Boot services for TREX, Changi Airport Group's marketplace. I also led its side of BCRS, Singapore's container deposit scheme.", value: "200+", proof: "merchants onboarded" },
  { icon: FiCpu, when: "THE NEXT STEP", title: "AI in production", text: "When LLMs became useful for real products, I built TREX AI on the same platform.", value: "100,000+", proof: "products enriched" },
  { icon: FiLayers, when: "GOING FURTHER", title: "Complete systems", text: "I built SmartHIS, a hospital system, alone from scratch, connected to India's national health ID.", value: "12", proof: "hospital modules" },
  { icon: FiMessageSquare, when: "TODAY", title: "RAG and AI agents", text: "I build and test AI that cites its sources and asks a person before it acts.", value: "95%", proof: "right passage in the top 5" },
];

function About() {
  return <section className="about-section section-pad" id="about">
    <div className="shell">
      <SectionHeading number="01" eyebrow="ABOUT ME" title="I keep learning, and I build what I learn." copy="I'm a Software Engineer at CJSS Technologies. I started with Java, brought AI into the same product, and now I build both together." />
      <div className="skill-card-grid">{path.map(({ icon: Icon, when, title, text, value, proof }) => <article className="skill-card path-card" key={title}><span className="skill-icon"><Icon aria-hidden="true" /></span><span className="path-when">{when}</span><h3>{title}</h3><p>{text}</p><div className="path-proof"><strong>{value}</strong><span>{proof}</span></div></article>)}</div>
    </div>
  </section>;
}

const trexAi = {
  metrics: [{ value: "100,000+", label: "products enriched" }, { value: "70–80%", label: "less manual catalogue QA" }],
  showcase: { title: "Showcased at the CJSS × CAG Annual Meet & AI Summit · Nov 2026", text: "Built single-handedly, then demoed live to Changi Airport Group stakeholders." },
  points: [
    "Merchants get suggested names, descriptions, and attributes before they submit a product, and accept changes field by field.",
    "Operators get severity-ranked audit findings and optional fixes before they approve or reject.",
    "A multi-provider LLM router (OpenAI, Gemini, AWS Bedrock) uses rules stored in DynamoDB, so guideline changes need no redeploy.",
    "Vision-based image validation and delta enrichment mean only meaningful changes are proposed.",
  ],
  stack: ["Python", "FastAPI", "Pydantic", "DynamoDB", "S3", "OpenAI", "Google Gemini", "AWS Bedrock", "Structured output", "Vision"],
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
        text: "Led the TREX design for Singapore's 10-cent container deposit across all Changi merchants, from requirements to the business demo. Also built its automatic refunds and sales reports in SAP Commerce Cloud.",
      },
    ],
    diagrams: [
      { caption: "DOCUSIGN MERCHANT ONBOARDING  /  SYSTEM FLOW", spec: docusignFlow },
      { caption: "TREX ↔ SAP COMMERCE  /  BCRS DEPOSIT FLOW", spec: sapBcrsFlow },
    ],
    details: [
      "Build and maintain Spring Boot microservices and REST and GraphQL APIs on AWS Lambda, AppSync, ECS, and DynamoDB.",
      "Trace production defects and bottlenecks with Datadog and Dynatrace, after evaluating both in a hands-on proof of concept.",
      "Write JUnit and Mockito tests, validate biweekly releases, and mentor junior engineers through code reviews.",
      "Integrate TREX with the iShopChangi storefront and Okta authentication.",
    ],
    stack: "JAVA  /  SPRING BOOT  /  GRAPHQL  /  AWS  /  DYNAMODB  /  DOCUSIGN",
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
        <strong>FEB 2024 — PRESENT</strong>
      </div>
      <div className="project-phases">
        {experience.map((role) => <article className="project-phase" key={role.project}>
          <div className="project-phase-heading"><span>CHANGI AIRPORT GROUP / 01</span><span>JAVA & CLOUD</span></div>
          <h4>{role.project}</h4><p className="experience-summary">{role.summary}</p>
          <div className="project-achievements" aria-label="Key achievements">{role.achievements.map((item) => <div key={item.title}>
            <span>{item.tag}</span><strong>{item.title}</strong><p>{item.text}</p>
          </div>)}</div>
          <p className="experience-stack">{role.stack}</p>
          <More label="Show daily work and system flows">
            <ul>{role.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            {role.diagrams.map((diagram) => <figure className="flow-figure" key={diagram.caption}><figcaption>{diagram.caption}</figcaption><FlowDiagram spec={diagram.spec} /></figure>)}
          </More>
        </article>)}
        <article className="project-phase">
          <div className="project-phase-heading"><span>CHANGI AIRPORT GROUP / 02</span><span>AI & INNOVATION</span></div>
          <h4>TREX AI — Product Catalogue Enrichment</h4>
          <p className="experience-summary">An LLM service that improves and audits product listings, with people making the final decision.</p>
          <div className="innovation-metrics" aria-label="TREX AI impact">{trexAi.metrics.map((metric) => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>
          <p className="innovation-showcase"><FiAward aria-hidden="true" /><span><strong>{trexAi.showcase.title}</strong>{trexAi.showcase.text}</span></p>
          <figure className="flow-figure"><figcaption>TREX AI  /  SYSTEM FLOW</figcaption><FlowDiagram spec={trexAiFlow} /></figure>
          <div className="work-card-bottom">{trexAi.stack.map((item) => <span key={item}>{item}</span>)}</div>
          <More label="Show how TREX AI works">
            <ul>{trexAi.points.map((point) => <li key={point}>{point}</li>)}</ul>
            <figure className="innovation-slide"><img src={trexAiTitleSlide} alt="Title slide of the TREX AI presentation: smarter product listings, built into TREX, with context in, relevant suggestions out, and people staying in control" width="1200" height="619" loading="lazy" /><figcaption>TITLE SLIDE FROM THE AI SUMMIT PRESENTATION</figcaption></figure>
          </More>
        </article>
      </div>
    </div>
  </section>;
}

const work = {
  platform: {
    number: "01",
    label: "INDEPENDENT PROJECT  /  JAVA + AI PLATFORM",
    title: "AI Support Platform",
    description: "One support system for many shops, each with its own rules, orders and data. The AI answers questions and prepares refunds, Java applies the policy, a person decides, and Kafka carries every refund event to an audit trail.",
    detail: "PostgreSQL shows each request only its own shop's orders and refunds. All AI calls go through a gateway with budgets, rate limits and a cache. Switching to a second AI provider is tested with a simulated one. Refund events use the outbox pattern, so refunds keep working while Kafka is down and the events arrive later. It runs on a free local model. Next: Kubernetes, monitoring and load tests.",
    tools: ["JAVA 17", "SPRING BOOT", "REACT", "TYPESCRIPT", "KAFKA", "POSTGRESQL", "REDIS", "PYTHON", "LANGGRAPH", "MCP", "QDRANT", "DOCKER"],
    results: [
      { value: "121", label: "automated tests, with real Kafka and PostgreSQL" },
      { value: "0", label: "refund events lost when Kafka was stopped during a refund" },
      { value: "3 s", label: "until the waiting events arrived after Kafka was back" },
      { value: "10 / 10", label: "new messages sorted correctly: wants a person, or not" },
    ],
    repo: "https://github.com/sohailahmedmohammad01/ai-support-platform",
    video: { file: "ai-support-platform-demo", seconds: 85, label: "Demo: a refund is approved while Kafka is stopped, and no event is lost" },
    system: "system-01",
    spec: platformFlow,
    footer: "One shop per row · Person approves · Every event recorded",
  },
  rag: {
    number: "02",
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
    number: "03",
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
  results: { value: string; label: string }[];
  repo?: string;
  video: { file: string; seconds: number; label: string };
};

function WorkCard({ project }: { project: Project }) {
  return <article className="work-card work-card-featured">
    <div className="work-card-top"><span>{project.label}</span><span className="work-card-number">{project.number}</span></div>
    <div className="his-intro work-intro">
      <div className="work-card-body">
        <h3>{project.title}</h3><p>{project.description}</p>
        {project.repo && <a className="work-repo" href={project.repo} target="_blank" rel="noreferrer">View code and test results on GitHub <FiExternalLink aria-hidden="true" /></a>}
      </div>
      <ul className="his-highlights" aria-label={`${project.title} results`}>{project.results.map((result) => <li key={result.label}><strong>{result.value}</strong><span>{result.label}</span></li>)}</ul>
    </div>
    <div className="work-demo"><figure className="work-video">
      <figcaption><strong>{project.video.label}</strong><span>{project.video.seconds} seconds, captions, no sound</span></figcaption>
      <video controls playsInline preload="none" width="1920" height="1080" aria-label={project.video.label} poster={`${import.meta.env.BASE_URL}videos/${project.video.file}.webp`} src={`${import.meta.env.BASE_URL}videos/${project.video.file}.mp4`} />
    </figure>
    {project.spec.steps && <div className="work-steps"><strong>How it works</strong><ol className="flow-steps">{project.spec.steps.map((step) => <li key={step}>{step}</li>)}</ol></div>}</div>
    <div className="work-card-bottom">{project.tools.map((tool) => <span key={tool}>{tool}</span>)}</div>
    <More label="Show the diagram and details">
      <p>{project.detail}</p>
      <div className={"project-system " + project.system}>
        <span className="system-label">SYSTEM FLOW</span>
        <FlowDiagram spec={project.spec} className="system-diagram" />
        <div className="system-footer"><FiCheck aria-hidden="true" />{project.footer}</div>
      </div>
    </More>
  </article>;
}

function Work() {
  return <section className="work-section section-pad" id="work">
    <div className="shell">
      <div className="work-top"><SectionHeading number="03" eyebrow="SELECTED WORK" title="Ideas into architecture." /><span className="work-count">FOUR SELECTED PROJECTS</span></div>
      <div className="work-grid">
        <WorkCard project={work.platform} />
        <WorkCard project={work.rag} />
        <WorkCard project={work.agent} />
        <SmartHisCaseStudy />
      </div>
      <p className="work-next"><strong>Also building:</strong> Zaiqa, a platform for hotels and restaurants with Java 21, Spring Boot, and React.</p>
    </div>
  </section>;
}

const photos = [
  { src: phoenixAward, alt: "CJSS Technologies Phoenix Award and certificate of excellence awarded to Mohammad Sohail Ahmed", caption: "BEST EMPLOYEE PHOENIX AWARD · 2026" },
  { src: awardMoment, alt: "Mohammad Sohail Ahmed receiving the CJSS recognition award with colleagues", caption: "A SHARED MOMENT AT CJSS" },
  { src: annualMeetSession, alt: "A presentation in progress at the CJSS and Changi Airport Group Annual Meet and AI Summit, seen from the back of the hall", caption: "CJSS × CAG AI SUMMIT · NOV 2026" },
  { src: annualMeetHall, alt: "Everyone attending the CJSS and Changi Airport Group Annual Meet and AI Summit, gathered in the event hall", caption: "THE FULL ANNUAL MEET" },
];

function Background() {
  return <section className="recognition-section section-pad" id="background">
    <div className="shell">
      <SectionHeading number="05" eyebrow="BACKGROUND" title="Award, education, and certificates." />
      <div className="award-block" id="recognition">
        <div className="award-line"><span className="award-star">✳</span><span>BEST EMPLOYEE PHOENIX AWARD <i /> 2026</span></div>
        <p className="recognition-lead">Alhamdulillah — I&apos;m grateful to receive Best Employee recognition at CJSS Technologies for my contribution to AI innovation and client projects.</p>
        <a className="text-link award-certificate-link" href={phoenixAward} target="_blank" rel="noreferrer">View award & certificate <FiArrowUpRight aria-hidden="true" /></a>
        <div className="award-photos">{photos.map((photo) => <figure key={photo.caption}><img src={photo.src} alt={photo.alt} loading="lazy" /><figcaption>{photo.caption}</figcaption></figure>)}</div>
      </div>
      <CredentialCards />
    </div>
  </section>;
}

function Contact() {
  return <footer className="contact-section" id="contact"><div className="shell">
    <div className="contact-top"><span>06 / LET&apos;S CONNECT</span><span>HAVE AN IDEA OR OPPORTUNITY?</span></div>
    <h2>Let&apos;s build something <em>meaningful.</em></h2>
    <a className="contact-email" href="mailto:sohailahmed.mohammad01@gmail.com">sohailahmed.mohammad01@gmail.com <FiArrowRight aria-hidden="true" /></a>
    <div className="contact-bottom"><div><a href="https://www.linkedin.com/in/mohammad-sohail-ahmed/" target="_blank" rel="noreferrer">LinkedIn <FiExternalLink aria-hidden="true" /></a><a href="https://github.com/sohailahmedmohammad01" target="_blank" rel="noreferrer">GitHub <FiExternalLink aria-hidden="true" /></a><a href="tel:+918106637318">+91 81066 37318 <FiArrowRight aria-hidden="true" /></a><a href={resumeHref} download={resumeFile}>Download résumé <FiDownload aria-hidden="true" /></a></div><span>HYDERABAD, INDIA</span></div>
    <div className="footer-fine"><span suppressHydrationWarning>© {new Date().getFullYear()} MOHAMMAD SOHAIL AHMED</span><span>DESIGNED WITH INTENTION · BUILT TO LAST</span><a href="#top">BACK TO TOP ↑</a></div>
  </div></footer>;
}

export default function App() {
  return <div className="site-page"><a className="skip-link" href="#about">Skip to content</a><Header /><main><Hero /><About /><Experience /><Work /><SkillsSection /><Background /></main><Contact /></div>;
}
