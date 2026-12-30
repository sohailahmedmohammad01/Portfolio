import { FiArrowUpRight, FiAward, FiCloud, FiCode, FiCpu, FiLayers } from "react-icons/fi";

const profileUrl = "https://www.linkedin.com/in/mohammad-sohail-ahmed/";
const certificationsUrl = `${profileUrl}details/certifications/`;

const skillGroups = [
  { icon: FiLayers, title: "Java backend", description: "Secure services and maintainable APIs.", skills: ["Java (8–21)", "Spring Boot", "Spring Security", "JPA / Hibernate", "REST APIs", "GraphQL", "Microservices"] },
  { icon: FiCpu, title: "AI & LLM systems", description: "Grounded answers, with people in control.", skills: ["Python", "FastAPI", "RAG", "AI Agents", "LangGraph", "MCP", "LLM Evaluation", "OpenAI / Gemini / Bedrock"] },
  { icon: FiCode, title: "Frontend & data", description: "The page and the database around the service.", skills: ["React", "TypeScript", "SQL", "PostgreSQL", "DynamoDB", "Redis"] },
  { icon: FiCloud, title: "Cloud & delivery", description: "From code review to production.", skills: ["AWS Lambda", "AppSync", "ECS", "Docker", "GitHub Actions", "JUnit", "Datadog"] },
];

export function SkillsSection() {
  return <section className="skills-section section-pad" id="skills">
    <div className="shell">
      <div className="detail-section-top"><div className="section-heading"><div className="section-index"><span>04</span><span>SKILLS</span></div><h2>Java, AI, and<br /><em>what connects them.</em></h2></div></div>
      <div className="skill-card-grid">{skillGroups.map(({ icon: Icon, title, description, skills }, index) => <article className="skill-card" key={title}>
        <div className="skill-card-top"><span className="skill-icon"><Icon aria-hidden="true" /></span><span className="skill-number">0{index + 1}</span></div>
        <h3>{title}</h3><p>{description}</p><ul className="skill-pills">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
      </article>)}</div>
      <p className="skills-learning"><strong>Currently learning</strong> Apache Kafka and Kubernetes</p>
    </div>
  </section>;
}

const credentials = [
  { brand: "RGUKT", type: "Degree", title: "B.Tech, Computer Science", subtitle: "Rajiv Gandhi University of Knowledge Technologies, Basar", detail: "2020–2024 · GPA 8.9/10", tone: "courses" },
  { brand: "ORACLE", type: "Professional certification", title: "Oracle Certified Associate", subtitle: "Java SE 8 Programmer", detail: "Issued July 2025", id: "102042221OCAJSE8", tone: "oracle", href: certificationsUrl },
  { brand: "aws", type: "Professional certification", title: "AWS Certified", subtitle: "Cloud Practitioner", detail: "Amazon Web Services", tone: "aws", href: certificationsUrl },
];

export function CredentialCards() {
  return <div className="credential-card-grid">{credentials.map((credential) => <article className={"credential-card credential-" + credential.tone} key={credential.title}>
    <div className="credential-card-brand"><strong>{credential.brand}</strong><FiAward aria-hidden="true" /></div>
    <span className="credential-type">{credential.type}</span><h3>{credential.title}</h3><p className="credential-subtitle">{credential.subtitle}</p>
    <div className="credential-card-meta"><p>{credential.detail}</p>{credential.id && <span>Credential ID: {credential.id}</span>}{credential.href && <a href={credential.href} target="_blank" rel="noreferrer">View on LinkedIn <FiArrowUpRight aria-hidden="true" /></a>}</div>
  </article>)}</div>;
}
