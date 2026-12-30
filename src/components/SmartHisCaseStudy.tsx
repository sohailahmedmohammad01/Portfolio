import { FiActivity, FiCheck, FiChevronDown, FiGitBranch, FiMessageCircle, FiShield } from "react-icons/fi";
import type { IconType } from "react-icons";
import { FlowDiagram, type FlowSpec } from "./FlowDiagram";
import { abdmFlow, hisReleaseFlow, rbacFlow, smartHisFlow, whatsappFlow } from "../diagrams";
import "../smarthis.css";

const modules = [
  { name: "Patient registration", note: "UHID · ABHA link · mobile search" },
  { name: "Appointments", note: "schedule templates · doctor absences" },
  { name: "OP consultation", note: "ICD-10 diagnoses · orders · dental chart" },
  { name: "Inpatient", note: "admissions · beds · summaries" },
  { name: "Laboratory", note: "orders · analyzer results" },
  { name: "Billing & cashier", note: "invoices · daily cash" },
  { name: "Reports", note: "cash · doctor · procedure revenue" },
  { name: "Cost & revenue centers", note: "financial administration" },
  { name: "Employees & users", note: "staff records · accounts" },
  { name: "Tenant & site admin", note: "multi-hospital · HFR IDs" },
  { name: "Security & roles", note: "menu-level CRUD privileges" },
  { name: "Licensing", note: "signed licences · feature gating" },
];

type DeepDive = {
  icon: IconType;
  tag: string;
  title: string;
  summary: string;
  caption: string;
  spec: FlowSpec;
  points: string[];
  chips: string[];
};

const deepDives: DeepDive[] = [
  {
    icon: FiActivity,
    tag: "01  /  NATIONAL HEALTH STACK",
    title: "ABDM — ABHA (M1) integration",
    summary: "At registration, reception can create a patient's ABHA (Ayushman Bharat Health Account) or verify an existing one, then link it to the hospital record, using ABDM's v3 APIs.",
    caption: "ABDM  /  M1 · ABHA CREATE, VERIFY, LINK",
    spec: abdmFlow,
    points: [
      "ABDM gateway client for the ABHA v3 APIs, with session-token handling, typed request and response models, and error parsing.",
      "Aadhaar numbers and OTPs encrypted with ABDM's public certificate (RSA-OAEP) before they leave the server. Any cipher ABDM does not document is refused.",
      "ABHA creation through Aadhaar OTP with ABDM's approved consent text, mobile verification, and ABHA address suggestions and creation.",
      "Verify an existing ABHA by ABHA number (Aadhaar or mobile OTP) or by mobile number, choosing between several ABHAs registered on one mobile.",
      "ABHA profile and ABHA card download, and linking the verified ABHA to the hospital patient (UHID).",
      "Multi-step flow state stored encrypted (AES-256-GCM, bound to its row and tenant) and cleaned up automatically. Every gateway request is logged.",
      "Sites carry HFR IDs and doctors carry HPR IDs, ready for the next ABDM milestones.",
    ],
    chips: ["ABDM v3 APIs", "ABHA (M1)", "Aadhaar OTP", "RSA-OAEP", "AES-256-GCM", "HFR / HPR"],
  },
  {
    icon: FiMessageCircle,
    tag: "02  /  PATIENT ENGAGEMENT",
    title: "WhatsApp appointment notifications with Twilio",
    summary: "Patients get a WhatsApp message when an appointment is booked, rescheduled, or cancelled, and a reminder before the visit. Each hospital connects its own Twilio account.",
    caption: "WHATSAPP  ·  TWILIO  /  TRANSACTIONAL OUTBOX",
    spec: whatsappFlow,
    points: [
      "Appointment changes write a notification to an outbox table in the same transaction, so no message is lost and none is sent for a booking that rolled back.",
      "Scheduled jobs send due messages and reminders for each hospital under row-level security, and check WhatsApp template approval status.",
      "Twilio settings per hospital, with the auth token encrypted (AES-GCM) before it is stored, plus a test mode to try sending safely.",
      "Only templates approved by Meta are sent, so messages are allowed outside the 24-hour customer-service window.",
      "Network errors, rate limits, and outages are retried after 1, 5, and 15 minutes. Permanent errors are marked failed, and reception can resend.",
      "Delivery status callbacks are accepted only when the X-Twilio-Signature header matches.",
    ],
    chips: ["Twilio API", "WhatsApp templates", "Transactional outbox", "Scheduled jobs", "AES-GCM", "Signed callbacks"],
  },
  {
    icon: FiShield,
    tag: "03  /  SECURITY",
    title: "Multi-tenant isolation and role-based access",
    summary: "Many hospitals share one deployment but are isolated in the database. Within each hospital, staff see only the menus and actions their role allows.",
    caption: "SPRING SECURITY  ·  POSTGRESQL RLS  /  RBAC",
    spec: rbacFlow,
    points: [
      "Shared-schema multi-tenancy with PostgreSQL row-level security. Every transaction sets the tenant with set_config, so the database itself filters rows by hospital.",
      "JWT in an HttpOnly cookie, so scripts in the browser cannot read the token.",
      "13 roles, including Doctor, Dentist, Nurse, Receptionist, Cashier, Billing, Allied Health, Administrative, Admin, and Super Admin.",
      "Privileges per role and menu (access, query, add, update, delete), managed by administrators from the UI.",
      "Administration endpoints protected with Spring Security role checks.",
      "Signed licence keys gate features per installation, with protection against setting the clock back.",
    ],
    chips: ["Spring Security", "JWT cookie", "PostgreSQL RLS", "CRUD privileges", "Multi-tenant", "Licensing"],
  },
  {
    icon: FiGitBranch,
    tag: "04  /  DEVOPS",
    title: "Release & deployment lifecycle on GitHub Actions",
    summary: "Every change goes through a pull request. Merges deploy to DEV automatically, main deploys to production, and versions and changelogs are generated from commit messages.",
    caption: "GITHUB ACTIONS  /  PULL REQUEST → DEV → PRODUCTION",
    spec: hisReleaseFlow,
    points: [
      "Two long-lived branches: feature/development deploys to DEV and main deploys to production. Pull requests into either run the checks.",
      "A Flyway check runs on every PR that touches the schema. It runs the full migration chain on a fresh PostgreSQL 16 database and enforces timestamped names, no edits to merged migrations, and newest-last ordering (production runs with out-of-order off).",
      "Docker images built with Buildx and pushed to GitHub Container Registry, tagged by branch, semantic version, and commit SHA, with GitHub Actions layer caching.",
      "Deploys over SSH through a Cloudflare Tunnel, so no SSH port is open to the internet. The server pulls the new image and restarts it with Docker Compose.",
      "Production sits behind a protected GitHub environment and is checked after every deploy. If the container exited, the job fails and prints its logs.",
      "Conventional Commits drive release-please. It keeps a release PR that bumps the Maven version and writes CHANGELOG.md. Merging it tags vX.Y.Z, creates the GitHub Release, and builds the versioned image.",
      "After each release, an automated back-merge PR brings main into feature/development and starts the next SNAPSHOT version, settling version conflicts automatically.",
      "The running version is shown in the app footer, so everyone can see what production runs.",
    ],
    chips: ["GitHub Actions", "Docker Buildx", "GHCR", "Docker Compose", "Cloudflare Tunnel", "Flyway", "release-please", "Conventional Commits"],
  },
];

const stackGroups = [
  { label: "BACKEND", items: ["Java 21", "Spring Boot 3", "Spring Security", "Spring Data JPA", "Thymeleaf", "REST APIs"] },
  { label: "DATA", items: ["PostgreSQL", "Row-level security", "Flyway", "pgcrypto"] },
  { label: "INTEGRATIONS", items: ["ABDM ABHA v3", "Twilio WhatsApp"] },
  { label: "DELIVERY", items: ["GitHub Actions", "Docker", "GHCR", "Cloudflare Tunnel", "release-please"] },
];

export function SmartHisCaseStudy() {
  return <article className="work-card work-card-featured his-case" id="smarthis">
    <div className="work-card-top"><span>INDEPENDENT PROJECT  /  JAVA FULL STACK</span><span className="work-card-number">04</span></div>

    <div className="his-intro">
      <div className="work-card-body">
        <h3>SmartHIS — Hospital Information System</h3>
        <p>A complete hospital system that I designed and built alone, from scratch. It covers registration, appointments, consultation, inpatient care, laboratory, billing, and reports, and keeps each hospital&apos;s data separate.</p>
        <p className="work-detail">It connects to India&apos;s national health ID (ABDM ABHA), sends patients WhatsApp updates, and releases through GitHub Actions.</p>
      </div>
      <ul className="his-highlights" aria-label="SmartHIS highlights">
        <li><strong>ABHA</strong><span>ABDM M1 — create · verify · link</span></li>
        <li><strong>RLS</strong><span>multi-hospital isolation in PostgreSQL</span></li>
        <li><strong>13</strong><span>roles with menu-level CRUD privileges</span></li>
        <li><strong>CI/CD</strong><span>GitHub Actions · release-please</span></li>
      </ul>
    </div>

    <div className="work-card-bottom">{["JAVA 21", "SPRING BOOT", "SPRING SECURITY", "THYMELEAF", "POSTGRESQL", "FLYWAY", "DOCKER", "GITHUB ACTIONS"].map((tool) => <span key={tool}>{tool}</span>)}</div>

    <details className="his-deep">
      <summary><span className="his-deep-more">Show the architecture, {modules.length} modules, and {deepDives.length} deep dives</span><span className="his-deep-less">Hide the details</span><FiChevronDown aria-hidden="true" /></summary>

    <div className="project-system system-02 his-system">
      <span className="system-label">PLATFORM ARCHITECTURE</span>
      <FlowDiagram spec={smartHisFlow} tone="light" className="system-diagram" />
      <div className="system-footer"><FiCheck aria-hidden="true" />ABDM ABHA · Multi-tenant · Role-scoped · Continuously delivered</div>
    </div>

    <div className="his-stack">{stackGroups.map((group) => <div key={group.label}>
      <span>{group.label}</span><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
    </div>)}</div>

    <div className="his-modules">
      <span className="his-label">HOSPITAL MODULES</span>
      <ul>{modules.map((module) => <li key={module.name}><strong>{module.name}</strong><span>{module.note}</span></li>)}</ul>
    </div>

    <div className="his-dives">
      {deepDives.map((dive) => {
        const Icon = dive.icon;
        return <section className="his-dive" key={dive.title} aria-label={dive.title}>
          <div className="his-dive-head"><span><Icon aria-hidden="true" />{dive.tag}</span></div>
          <h4>{dive.title}</h4>
          <p className="his-dive-summary">{dive.summary}</p>
          <figure className="his-dive-flow"><figcaption>{dive.caption}</figcaption><FlowDiagram spec={dive.spec} tone="light" /></figure>
          <div className="his-dive-chips">{dive.chips.map((chip) => <span key={chip}>{chip}</span>)}</div>
          <details className="his-dive-details">
            <summary><span className="his-more">Show implementation details ({dive.points.length})</span><span className="his-less">Hide implementation details</span><FiChevronDown aria-hidden="true" /></summary>
            <ul className="his-dive-points">{dive.points.map((point) => <li key={point}>{point}</li>)}</ul>
          </details>
        </section>;
      })}
    </div>
    </details>
  </article>;
}
