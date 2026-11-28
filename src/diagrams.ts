import type { FlowSpec } from "./components/FlowDiagram";

/** Column x positions for 124px-wide nodes with a 28px gap. */
const col = (i: number) => 75 + i * 152;
/** Column x positions for compact 112px-wide nodes used in half-width cards. */
const tight = (i: number) => 62 + i * 136;

export const trexAiFlow: FlowSpec = {
  width: 776,
  height: 250,
  ariaLabel: "TREX AI enrichment: merchant drafts and operator reviews go through a multi-provider LLM router, image and web checks, and delta suggestions, ending in field-level acceptance or severity-ranked audit findings",
  lanes: [{ y: 26, label: "MERCHANT" }, { y: 141, label: "OPERATOR" }],
  nodes: [
    { id: "merchant", x: 75, y: 60, label: "Product draft", sub: "create / update", kind: "start" },
    { id: "operator", x: 75, y: 170, label: "Approval queue", sub: "approve / reject", kind: "start" },
    { id: "router", x: 235, y: 115, w: 150, label: "LLM router", sub: "OpenAI·Gemini·Bedrock", kind: "ai" },
    { id: "rules", x: 235, y: 215, w: 150, label: "Guideline rules", sub: "DynamoDB-backed" },
    { id: "vision", x: 397, y: 115, label: "Vision + web", sub: "image · web search" },
    { id: "delta", x: 549, y: 115, label: "Delta changes", sub: "only real edits" },
    { id: "accept", x: 701, y: 60, label: "Field review", sub: "accept per field", kind: "end" },
    { id: "audit", x: 701, y: 170, label: "Audit findings", sub: "severity-ranked", kind: "end" },
  ],
  edges: [
    { from: "merchant", to: "router" },
    { from: "operator", to: "router" },
    { from: "rules", to: "router", route: "v", dashed: true, label: "no redeploy" },
    { from: "router", to: "vision" },
    { from: "vision", to: "delta" },
    { from: "delta", to: "accept" },
    { from: "delta", to: "audit" },
  ],
};

export const docusignFlow: FlowSpec = {
  width: 760,
  height: 112,
  ariaLabel: "DocuSign merchant onboarding: merchant contract in TREX, pre-filled agreement, DocuSign e-signature, status webhook back to TREX, merchant onboarded",
  nodes: [
    { id: "merchant", x: col(0), y: 56, label: "Merchant", sub: "contract in TREX", kind: "start" },
    { id: "agreement", x: col(1), y: 56, label: "Agreement", sub: "terms pre-filled" },
    { id: "docusign", x: col(2), y: 56, label: "DocuSign", sub: "e-signature", kind: "ai" },
    { id: "webhook", x: col(3), y: 56, label: "Status update", sub: "signed → TREX" },
    { id: "onboarded", x: col(4), y: 56, label: "Onboarded", sub: "200+ merchants", kind: "end" },
  ],
  edges: [
    { from: "merchant", to: "agreement" },
    { from: "agreement", to: "docusign" },
    { from: "docusign", to: "webhook" },
    { from: "webhook", to: "onboarded" },
  ],
};

export const sapBcrsFlow: FlowSpec = {
  width: 760,
  height: 250,
  ariaLabel: "TREX and SAP Commerce integration with order data flowing back to TREX, and the BCRS deposit flow from product setup through checkout deposit, automatic refund, and reports",
  lanes: [{ y: 24, label: "TREX ↔ SAP COMMERCE" }, { y: 166, label: "BCRS · 10¢ DEPOSIT" }],
  nodes: [
    { id: "trex", x: col(0), y: 58, label: "TREX", sub: "products · prices", kind: "start" },
    { id: "sync", x: col(1), y: 58, label: "Catalog sync", sub: "price · promo" },
    { id: "sap", x: col(2), y: 58, label: "SAP Commerce", sub: "ImpEx · Solr · OCC", kind: "ai" },
    { id: "isc", x: col(3), y: 58, label: "iShopChangi", sub: "storefront" },
    { id: "orders", x: col(4), y: 58, label: "Orders", sub: "checkout · payment", kind: "end" },
    { id: "setup", x: col(0), y: 200, label: "Product setup", sub: "approval flow", kind: "start" },
    { id: "bulk", x: col(1), y: 200, label: "Bulk upload", sub: "eligible SKUs" },
    { id: "deposit", x: col(2), y: 200, label: "Deposit charged", sub: "10¢ / container" },
    { id: "refund", x: col(3), y: 200, label: "Auto refund", sub: "SAP Commerce" },
    { id: "reports", x: col(4), y: 200, label: "Reports", sub: "sales · receipts", kind: "end" },
  ],
  edges: [
    { from: "trex", to: "sync" },
    { from: "sync", to: "sap" },
    { from: "sap", to: "isc" },
    { from: "isc", to: "orders" },
    { from: "orders", to: "trex", route: "below", depth: 44, dashed: true, label: "order + payment details back to TREX" },
    { from: "setup", to: "bulk" },
    { from: "bulk", to: "deposit" },
    { from: "deposit", to: "refund" },
    { from: "refund", to: "reports" },
  ],
};

export const zaiqaFlow: FlowSpec = {
  width: 912,
  height: 200,
  ariaLabel: "Zaiqa: staff sign in with JWT and roles, branch-scoped access, hotel PMS and restaurant modules, domain events through Spring Modulith, billing, and per-branch reports",
  nodes: [
    { id: "staff", x: col(0), y: 100, label: "Staff sign-in", sub: "JWT · 7 roles", kind: "start" },
    { id: "branch", x: col(1), y: 100, label: "Branch scope", sub: "multi-site RBAC" },
    { id: "pms", x: col(2), y: 48, label: "Hotel PMS", sub: "rooms · folios" },
    { id: "rest", x: col(2), y: 152, label: "Restaurant", sub: "orders · tables" },
    { id: "events", x: col(3), y: 100, label: "Domain events", sub: "Spring Modulith", kind: "ai" },
    { id: "billing", x: col(4), y: 100, label: "Billing", sub: "folios · invoices" },
    { id: "reports", x: col(5), y: 100, label: "Reports", sub: "per branch", kind: "end" },
  ],
  edges: [
    { from: "staff", to: "branch" },
    { from: "branch", to: "pms" },
    { from: "branch", to: "rest" },
    { from: "pms", to: "events" },
    { from: "rest", to: "events" },
    { from: "events", to: "billing" },
    { from: "billing", to: "reports" },
  ],
};

export const ragFlow: FlowSpec = {
  width: 532,
  height: 206,
  ariaLabel: "Multi-agent RAG: documents are embedded with Gemini into Qdrant; questions go through an agent router and access-filtered retrieval to a grounded answer",
  lanes: [{ y: 22, label: "INGEST" }, { y: 138, label: "QUERY" }],
  nodes: [
    { id: "docs", x: tight(0), y: 56, w: 112, label: "Documents", sub: "upload · parse", kind: "start" },
    { id: "embed", x: tight(1), y: 56, w: 112, label: "Embeddings", sub: "Gemini" },
    { id: "qdrant", x: tight(2), y: 56, w: 112, label: "Qdrant", sub: "vectors + meta", kind: "ai" },
    { id: "question", x: tight(0), y: 172, w: 112, label: "Question", sub: "user query", kind: "start" },
    { id: "agents", x: tight(1), y: 172, w: 112, label: "Agent router", sub: "specialist agents" },
    { id: "retrieve", x: tight(2), y: 172, w: 112, label: "Retrieval", sub: "RBAC filters" },
    { id: "answer", x: tight(3), y: 172, w: 112, label: "Answer", sub: "grounded", kind: "end" },
  ],
  edges: [
    { from: "docs", to: "embed" },
    { from: "embed", to: "qdrant" },
    { from: "qdrant", to: "retrieve", route: "v", dashed: true, label: "semantic search" },
    { from: "question", to: "agents" },
    { from: "agents", to: "retrieve" },
    { from: "retrieve", to: "answer" },
  ],
};

export const smartHisFlow: FlowSpec = {
  width: 912,
  height: 204,
  ariaLabel: "SmartHIS architecture: staff sign in, the tenant and role scope is applied, registration links ABHA through the ABDM gateway, appointments send WhatsApp notifications through Twilio, clinical work in OPD, inpatient and laboratory flows into billing and then reports",
  nodes: [
    { id: "login", x: col(0), y: 102, label: "Staff sign-in", sub: "JWT · secure cookie", kind: "start" },
    { id: "tenant", x: col(1), y: 102, label: "Tenant + RBAC", sub: "RLS · privileges" },
    { id: "reg", x: col(2), y: 36, label: "Registration", sub: "UHID · search" },
    { id: "appt", x: col(2), y: 168, label: "Appointments", sub: "schedules · absences" },
    { id: "abdm", x: col(3), y: 36, label: "ABDM gateway", sub: "ABHA · M1", kind: "ai" },
    { id: "clinical", x: col(3), y: 102, label: "Clinical", sub: "OPD · IPD · Lab" },
    { id: "wa", x: col(3), y: 168, label: "WhatsApp", sub: "Twilio notifications", kind: "ai" },
    { id: "billing", x: col(4), y: 102, label: "Billing", sub: "cash · invoices" },
    { id: "reports", x: col(5), y: 102, label: "Reports", sub: "revenue · cash", kind: "end" },
  ],
  edges: [
    { from: "login", to: "tenant" },
    { from: "tenant", to: "reg" },
    { from: "tenant", to: "appt" },
    { from: "reg", to: "abdm" },
    { from: "reg", to: "clinical" },
    { from: "appt", to: "clinical" },
    { from: "appt", to: "wa" },
    { from: "clinical", to: "billing" },
    { from: "billing", to: "reports" },
  ],
};

export const abdmFlow: FlowSpec = {
  width: 760,
  height: 252,
  ariaLabel: "ABDM ABHA (M1): creating an ABHA with consent, encrypted Aadhaar OTP, mobile verification, ABHA address and ABHA card; or verifying an existing ABHA by ABHA number or mobile OTP, choosing an account, fetching the profile, and linking it to the hospital patient",
  lanes: [{ y: 24, label: "CREATE ABHA  ·  AADHAAR OTP" }, { y: 166, label: "VERIFY EXISTING ABHA  ·  ABHA NUMBER OR MOBILE" }],
  nodes: [
    { id: "consent", x: col(0), y: 58, label: "Patient consent", sub: "ABDM-approved text", kind: "start" },
    { id: "aadhaar", x: col(1), y: 58, label: "Aadhaar OTP", sub: "RSA-OAEP encrypted", kind: "ai" },
    { id: "mobile", x: col(2), y: 58, label: "Mobile verify", sub: "OTP when needed" },
    { id: "address", x: col(3), y: 58, label: "ABHA address", sub: "suggest · create" },
    { id: "card", x: col(4), y: 58, label: "ABHA card", sub: "profile · download" },
    { id: "lookup", x: col(0), y: 200, label: "ABHA no. / mobile", sub: "receptionist search", w: 132, kind: "start" },
    { id: "otp", x: col(1), y: 200, label: "Login OTP", sub: "Aadhaar or mobile", kind: "ai" },
    { id: "pick", x: col(2), y: 200, label: "Pick account", sub: "ABHAs on 1 mobile" },
    { id: "profile", x: col(3), y: 200, label: "ABHA profile", sub: "ABDM demographics" },
    { id: "linked", x: col(4), y: 200, label: "Linked patient", sub: "UHID ↔ ABHA", kind: "end" },
  ],
  edges: [
    { from: "consent", to: "aadhaar" },
    { from: "aadhaar", to: "mobile" },
    { from: "mobile", to: "address" },
    { from: "address", to: "card" },
    { from: "card", to: "linked", route: "v", dashed: true, label: "link to patient" },
    { from: "lookup", to: "otp" },
    { from: "otp", to: "pick" },
    { from: "pick", to: "profile" },
    { from: "profile", to: "linked" },
  ],
};

export const whatsappFlow: FlowSpec = {
  width: 760,
  height: 156,
  ariaLabel: "WhatsApp appointment notifications: an appointment is booked, rescheduled or cancelled, a notification is written to an outbox in the same transaction, a per-tenant dispatcher sends it through the Twilio API with an approved template, and a signed status callback records delivery; failures are retried",
  nodes: [
    { id: "event", x: col(0), y: 46, label: "Appointment event", sub: "book · move · cancel", w: 132, kind: "start" },
    { id: "outbox", x: col(1), y: 46, label: "Outbox", sub: "same transaction" },
    { id: "dispatch", x: col(2), y: 46, label: "Dispatcher", sub: "per tenant · RLS" },
    { id: "twilio", x: col(3), y: 46, label: "Twilio API", sub: "approved template", kind: "ai" },
    { id: "status", x: col(4), y: 46, label: "Delivered", sub: "signed callback", kind: "end" },
  ],
  edges: [
    { from: "event", to: "outbox" },
    { from: "outbox", to: "dispatch" },
    { from: "dispatch", to: "twilio" },
    { from: "twilio", to: "status" },
    { from: "twilio", to: "dispatch", route: "below", depth: 44, dashed: true, label: "retry after 1 · 5 · 15 min, then reception can resend" },
  ],
};

export const rbacFlow: FlowSpec = {
  width: 760,
  height: 156,
  ariaLabel: "Multi-tenant access control: staff sign in with a JWT in an HttpOnly cookie, the tenant is set for every transaction so PostgreSQL row-level security filters the data, the user's role is resolved, menu privileges allow access, query, add, update or delete, and the screen or API shows only allowed actions",
  nodes: [
    { id: "login", x: col(0), y: 46, label: "Staff sign-in", sub: "JWT · HttpOnly", kind: "start" },
    { id: "tenant", x: col(1), y: 46, label: "Tenant context", sub: "set_config · RLS" },
    { id: "role", x: col(2), y: 46, label: "Role", sub: "13 roles" },
    { id: "priv", x: col(3), y: 46, label: "Menu privileges", sub: "access · CRUD", kind: "ai" },
    { id: "scope", x: col(4), y: 46, label: "Screen / API", sub: "allowed actions only", kind: "end" },
  ],
  edges: [
    { from: "login", to: "tenant" },
    { from: "tenant", to: "role" },
    { from: "role", to: "priv" },
    { from: "priv", to: "scope" },
    { from: "tenant", to: "scope", route: "below", depth: 44, dashed: true, label: "PostgreSQL filters every row by tenant, enforced in the database" },
  ],
};

export const hisReleaseFlow: FlowSpec = {
  width: 760,
  height: 252,
  ariaLabel: "SmartHIS release lifecycle on GitHub Actions: pull requests with Conventional Commits run a Flyway migration check on a fresh PostgreSQL database, merges to feature/development build a Docker image to GitHub Container Registry and deploy to DEV over a Cloudflare Tunnel; promoting to main deploys production behind an environment gate with a health check, and release-please tags the version, writes the changelog and opens a back-merge with the next snapshot",
  lanes: [{ y: 24, label: "PULL REQUEST → DEV  (feature/development)" }, { y: 166, label: "MAIN → PRODUCTION  ·  RELEASE-PLEASE VERSIONING" }],
  nodes: [
    { id: "branch", x: col(0), y: 58, label: "Pull request", sub: "conventional commits", kind: "start" },
    { id: "flyway", x: col(1), y: 58, label: "Flyway check", sub: "fresh Postgres 16" },
    { id: "merge", x: col(2), y: 58, label: "Merge", sub: "feature/development" },
    { id: "image", x: col(3), y: 58, label: "Docker image", sub: "Buildx → GHCR", kind: "ai" },
    { id: "dev", x: col(4), y: 58, label: "DEV", sub: "Cloudflare Tunnel" },
    { id: "promote", x: col(0), y: 200, label: "Promote", sub: "dev → main", kind: "start" },
    { id: "prod", x: col(1), y: 200, label: "PROD deploy", sub: "env gate · compose", kind: "ai" },
    { id: "health", x: col(2), y: 200, label: "Health check", sub: "container state" },
    { id: "release", x: col(3), y: 200, label: "Release PR", sub: "release-please" },
    { id: "tag", x: col(4), y: 200, label: "Tag + back-merge", sub: "vX.Y.Z · snapshot", w: 132, kind: "end" },
  ],
  edges: [
    { from: "branch", to: "flyway" },
    { from: "flyway", to: "merge" },
    { from: "merge", to: "image" },
    { from: "image", to: "dev" },
    { from: "promote", to: "prod" },
    { from: "prod", to: "health" },
    { from: "health", to: "release" },
    { from: "release", to: "tag" },
  ],
};

export const releaseFlow: FlowSpec = {
  width: 760,
  height: 150,
  ariaLabel: "Biweekly release flow: Jira sprint, DEV, QA, business sign-off, then PROD deployment, with requirements and release notes kept in Confluence",
  nodes: [
    { id: "sprint", x: col(0), y: 46, label: "Sprint", sub: "Jira · 2 weeks", kind: "start" },
    { id: "dev", x: col(1), y: 46, label: "DEV", sub: "build + unit tests" },
    { id: "qa", x: col(2), y: 46, label: "QA", sub: "regression testing" },
    { id: "signoff", x: col(3), y: 46, label: "Business sign-off", sub: "stakeholder approval", w: 132, kind: "ai" },
    { id: "prod", x: col(4), y: 46, label: "PROD", sub: "biweekly release", kind: "end" },
  ],
  edges: [
    { from: "sprint", to: "dev" },
    { from: "dev", to: "qa" },
    { from: "qa", to: "signoff" },
    { from: "signoff", to: "prod" },
    { from: "sprint", to: "prod", route: "below", depth: 40, dashed: true, label: "requirements → release notes in Confluence" },
  ],
};
