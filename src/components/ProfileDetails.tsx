import { FiArrowUpRight, FiAward, FiCloud, FiCode, FiCpu, FiDatabase, FiLayers, FiTool } from "react-icons/fi";
import rguktLogo from "../images/rgukt-basar-logo.jpg";

const profileUrl = "https://www.linkedin.com/in/mohammad-sohail-ahmed/";
const certificationsUrl = `${profileUrl}details/certifications/`;

const skillGroups = [
  { icon: FiCpu, title: "AI & LLM systems", description: "Grounded answers, with people in control.", skills: ["RAG", "AI Agents", "LangGraph", "MCP", "LLM Routing", "Embeddings", "Vector Search", "Qdrant", "LLM Evaluation", "OpenAI", "Gemini", "AWS Bedrock"] },
  { icon: FiLayers, title: "Backend engineering", description: "Secure services and maintainable APIs.", skills: ["Spring Boot", "Spring Security", "Spring Modulith", "JPA / Hibernate", "FastAPI", "REST APIs", "GraphQL", "Microservices", "JWT / RBAC", "Okta"] },
  { icon: FiCode, title: "Languages", description: "Java first. Oracle certified.", skills: ["Java (8–21)", "Python", "SQL", "TypeScript", "JavaScript", "React"] },
  { icon: FiCloud, title: "Cloud & data", description: "Serverless workflows and dependable data layers.", skills: ["AWS Lambda", "AppSync", "ECS", "EC2", "S3", "CloudWatch", "DynamoDB", "PostgreSQL", "MySQL", "Flyway"] },
  { icon: FiTool, title: "Testing & delivery", description: "Ownership from code review to production.", skills: ["JUnit", "Mockito", "Docker", "GitHub Actions", "Jenkins", "Maven", "Dynatrace", "Datadog", "Agile / Scrum"] },
  { icon: FiDatabase, title: "SAP Commerce Cloud", description: "Enterprise commerce, from catalog to checkout.", skills: ["OCC APIs", "Custom Extensions", "FlexibleSearch", "ImpEx", "Solr", "CronJobs"] },
];

export function SkillsSection() {
  return <section className="skills-section section-pad" id="skills">
    <div className="shell">
      <div className="detail-section-top"><div className="section-heading"><div className="section-index"><span>04</span><span>SKILLS</span></div><h2>Technical depth.<br /><em>Practical range.</em></h2></div></div>
      <div className="skill-card-grid">{skillGroups.map(({ icon: Icon, title, description, skills }, index) => <article className="skill-card" key={title}>
        <div className="skill-card-top"><span className="skill-icon"><Icon aria-hidden="true" /></span><span className="skill-number">0{index + 1}</span></div>
        <h3>{title}</h3><p>{description}</p><ul className="skill-pills">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
      </article>)}</div>
    </div>
  </section>;
}

export function EducationSection() {
  return <section className="education-section section-pad" id="education"><div className="shell">
    <div className="section-heading"><div className="section-index"><span>05</span><span>EDUCATION</span></div><h2>A foundation to<br /><em>keep building on.</em></h2></div>
    <div className="education-feature">
      <div className="education-logo"><img src={rguktLogo} alt="Rajiv Gandhi University of Knowledge Technologies Basar logo" width="500" height="500" loading="lazy" /></div>
      <div className="education-degree"><span className="mini-label">BACHELOR OF TECHNOLOGY · 2020–2024</span><h3>Computer Science<br />& Engineering</h3><p>Rajiv Gandhi University of Knowledge Technologies</p><span className="education-location">IIIT-RGUKT, Basar</span><div className="education-dates"><span>2020 <i /></span><span>Graduated May 2024</span></div></div>
      <div className="education-result"><span>ACADEMIC RESULT</span><strong>8.9<small>/10</small></strong><p>Grade Point Average</p><div><FiAward aria-hidden="true" /><span>Class of 2024</span></div></div>
    </div>
  </div></section>;
}

const credentials = [
  { brand: "ORACLE", type: "Professional certification", title: "Oracle Certified Associate", subtitle: "Java SE 8 Programmer", detail: "Issued July 2025", id: "102042221OCAJSE8", tone: "oracle", href: certificationsUrl },
  { brand: "aws", type: "Professional certification", title: "AWS Certified", subtitle: "Cloud Practitioner", detail: "Amazon Web Services", tone: "aws", href: certificationsUrl },
  { brand: "Courses", type: "Continued learning", title: "Further study", subtitle: "Data Science (Pregrad, 2022), Python Core, and Blockchain (NPTEL)", detail: "Course certificates", tone: "courses", href: certificationsUrl },
];

export function CredentialsSection() {
  return <section className="certifications-section section-pad" id="credentials"><div className="shell">
    <div className="detail-section-top"><div className="section-heading"><div className="section-index"><span>06</span><span>CREDENTIALS & CONTINUED LEARNING</span></div><h2>Knowledge, earned.<br /><em>Curiosity, ongoing.</em></h2></div></div>
    <div className="credential-card-grid">{credentials.map((credential) => <article className={"credential-card credential-" + credential.tone} key={credential.title}>
      <div className="credential-card-brand"><strong>{credential.brand}</strong><FiAward aria-hidden="true" /></div>
      <span className="credential-type">{credential.type}</span><h3>{credential.title}</h3><p className="credential-subtitle">{credential.subtitle}</p>
      <div className="credential-card-meta"><p>{credential.detail}</p>{credential.id && <span>Credential ID: {credential.id}</span>}<a href={credential.href} target="_blank" rel="noreferrer">View on LinkedIn <FiArrowUpRight aria-hidden="true" /></a></div>
    </article>)}</div>
  </div></section>;
}
