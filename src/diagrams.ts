import type { FlowSpec } from "./components/FlowDiagram";

/** Column x positions for 124px-wide nodes with a 28px gap. */
const col = (i: number) => 75 + i * 152;

export const trexAiFlow: FlowSpec = {
  steps: ["A merchant drafts a product, or an operator opens it for approval", "The LLM router picks a model and applies the guideline rules", "Images and web facts are checked", "Only meaningful changes are suggested", "The merchant accepts field by field, and the operator sees ranked findings"],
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
  steps: ["A merchant's contract starts in TREX", "The agreement is filled in automatically", "The merchant signs in DocuSign", "TREX receives the signed status", "The merchant is onboarded"],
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

export const ragFlow: FlowSpec = {
  steps: ["HR uploads a file and picks the roles", "The text is read, split, and stored with those roles", "A signed-in user asks a question", "The search looks only at what that role may read", "The best matches are ranked", "The answer cites its source, warns, or refuses"],
  width: 912,
  height: 206,
  ariaLabel: "Role-aware RAG: HR uploads a file and picks roles, text is extracted with OCR for pictures, then embedded into Qdrant with the allowed roles. A question goes through the Spring Boot gateway and token check to a role-filtered hybrid search, a reranker, and an answer with its source. Weak matches get a warning or a refusal",
  lanes: [{ y: 22, label: "ADD A DOCUMENT" }, { y: 138, label: "ASK A QUESTION" }],
  nodes: [
    { id: "upload", x: col(0), y: 56, label: "Upload", sub: "HR picks roles", kind: "start" },
    { id: "read", x: col(1), y: 56, label: "Read file", sub: "text + OCR" },
    { id: "embed", x: col(2), y: 56, label: "Embed", sub: "chunk by chunk" },
    { id: "qdrant", x: col(3), y: 56, label: "Qdrant", sub: "vectors + roles", kind: "ai" },
    { id: "question", x: col(0), y: 172, label: "Question", sub: "signed-in user", kind: "start" },
    { id: "gateway", x: col(1), y: 172, label: "Spring Boot", sub: "signs JWT role" },
    { id: "verify", x: col(2), y: 172, label: "FastAPI", sub: "verifies token" },
    { id: "search", x: col(3), y: 172, label: "Hybrid search", sub: "role-filtered", kind: "ai" },
    { id: "rerank", x: col(4), y: 172, label: "Rerank", sub: "scores each match" },
    { id: "answer", x: col(5), y: 172, label: "Answer", sub: "cites or refuses", kind: "end" },
  ],
  edges: [
    { from: "upload", to: "read" },
    { from: "read", to: "embed" },
    { from: "embed", to: "qdrant" },
    { from: "qdrant", to: "search", route: "v", dashed: true, label: "allowed only" },
    { from: "question", to: "gateway" },
    { from: "gateway", to: "verify" },
    { from: "verify", to: "search" },
    { from: "search", to: "rerank" },
    { from: "rerank", to: "answer" },
  ],
};

export const platformFlow: FlowSpec = {
  steps: ["A customer of one shop writes a message", "The AI agent reads that shop's rules and orders", "Java applies the policy and sets the amount", "A support lead approves or rejects", "The refund and its event are saved together", "Kafka carries the event to the audit trail"],
  width: 912,
  height: 206,
  ariaLabel: "AI support platform: a customer's message goes to a LangGraph agent, which reaches the AI models through a gateway with budgets, a cache and a backup model. The Java order service applies the shop's policy and sets the refund amount, and the refund waits until a support lead approves it and it is paid once. Each refund event is saved in an outbox in the same transaction, sent through Kafka, and recorded once in an audit trail",
  lanes: [{ y: 22, label: "ONE REFUND" }, { y: 138, label: "BEHIND IT" }],
  nodes: [
    { id: "message", x: col(0), y: 56, label: "Message", sub: "one shop's customer", kind: "start" },
    { id: "agent", x: col(1), y: 56, label: "AI agent", sub: "LangGraph", kind: "ai" },
    { id: "policy", x: col(2), y: 56, label: "Java via MCP", sub: "policy + amount" },
    { id: "waiting", x: col(3), y: 56, label: "Refund waits", sub: "agent pauses" },
    { id: "lead", x: col(4), y: 56, label: "Support lead", sub: "approve / reject" },
    { id: "pay", x: col(5), y: 56, label: "Pay once", sub: "by the Java code", kind: "end" },
    { id: "gateway", x: col(1), y: 172, label: "LLM gateway", sub: "budgets + fallback", kind: "ai" },
    { id: "outbox", x: col(2), y: 172, label: "Outbox", sub: "same transaction" },
    { id: "kafka", x: col(3), y: 172, label: "Kafka", sub: "refund events" },
    { id: "audit", x: col(4), y: 172, label: "Audit trail", sub: "each event once", kind: "end" },
  ],
  edges: [
    { from: "message", to: "agent" },
    { from: "agent", to: "policy" },
    { from: "policy", to: "waiting" },
    { from: "waiting", to: "lead" },
    { from: "lead", to: "pay" },
    { from: "agent", to: "gateway", route: "v", label: "asks" },
    { from: "policy", to: "outbox", route: "v", dashed: true, label: "event" },
    { from: "outbox", to: "kafka" },
    { from: "kafka", to: "audit" },
  ],
};

export const agentFlow: FlowSpec = {
  steps: ["A signed-in customer writes a message", "The AI agent finds the order and asks for a refund", "A second check compares it with the customer's words", "Java applies the policy and sets the amount", "The agent waits until a person approves", "Every reply is compared with the database"],
  width: 912,
  height: 206,
  ariaLabel: "AI order support agent: a customer's message goes to a LangGraph agent. A refund request passes a second check against the customer's own words, then the Java service applies the policy and sets the amount, and the request waits until a support lead approves or rejects it. An approved refund is paid once. Every reply is compared with the database before the customer sees it",
  lanes: [{ y: 22, label: "ASK FOR A REFUND" }, { y: 138, label: "EVERY REPLY" }],
  nodes: [
    { id: "message", x: col(0), y: 56, label: "Message", sub: "signed-in customer", kind: "start" },
    { id: "agent", x: col(1), y: 56, label: "AI agent", sub: "LangGraph", kind: "ai" },
    { id: "words", x: col(2), y: 56, label: "Second check", sub: "customer's words", kind: "ai" },
    { id: "policy", x: col(3), y: 56, label: "Java via MCP", sub: "policy + amount" },
    { id: "waiting", x: col(4), y: 56, label: "Refund waits", sub: "agent pauses" },
    { id: "lead", x: col(5), y: 56, label: "Support lead", sub: "approve / reject", kind: "end" },
    { id: "verify", x: col(1), y: 172, label: "Reply check", sub: "against database" },
    { id: "reply", x: col(2), y: 172, label: "Reply", sub: "or the records", kind: "end" },
    { id: "pay", x: col(5), y: 172, label: "Pay once", sub: "by the Java code" },
  ],
  edges: [
    { from: "message", to: "agent" },
    { from: "agent", to: "words" },
    { from: "words", to: "policy" },
    { from: "policy", to: "waiting" },
    { from: "waiting", to: "lead" },
    { from: "agent", to: "verify", route: "v", label: "draft" },
    { from: "verify", to: "reply" },
    { from: "lead", to: "pay", route: "v", dashed: true, label: "approved" },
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
