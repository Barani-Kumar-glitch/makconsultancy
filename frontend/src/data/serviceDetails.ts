export interface ServiceEnrichment {
  meta_title: string;
  meta_description: string;
  overview: string;
  features: string[];
  benefits: string[];
  techSlugs: string[];
  delivery_process: string[];
  faqs: { question: string; answer: string }[];
}

export interface IndustryEnrichment {
  meta_title: string;
  meta_description: string;
  faqs: { question: string; answer: string }[];
}

export const DIVISION_META: Record<string, { meta_title: string; meta_description: string }> = {
  "software-development": {
    meta_title: "Custom Software Development in Chennai | MAK Consultancy",
    meta_description:
      "Full-stack custom web apps, mobile apps, enterprise ERP, REST APIs, UI/UX design & QA testing in Chennai by MAK Consultancy Services. Request a quote.",
  },
  "ai-automation": {
    meta_title: "AI Automation & Chatbot Agency Chennai | MAK Consultancy",
    meta_description:
      "Deploy domain-trained WhatsApp AI chatbots, workflow automation, ML models, computer vision, NLP & RPA in Chennai with MAK Consultancy Services.",
  },
  "saas-products": {
    meta_title: "SaaS & White-Label Product Studio | MAK Consultancy Services",
    meta_description:
      "Launch multi-tenant SaaS platforms, rapid MVPs, white-label portals & GST subscription billing software engineered in Chennai by MAK Consultancy.",
  },
  "cloud-managed-it": {
    meta_title: "Cloud Migration & DevOps Services Chennai | MAK Consultancy",
    meta_description:
      "Zero-downtime AWS, Azure & GCP migrations, CI/CD pipelines, 24/7 SRE support, OWASP security hardening & automated backups from MAK Consultancy.",
  },
  "it-consulting": {
    meta_title: "IT Consulting & Architecture Audits | MAK Consultancy",
    meta_description:
      "Executive IT strategy roadmaps, architecture & security audits, ERP/CRM implementation & process optimization in Chennai by MAK Consultancy Services.",
  },
};

export const SERVICE_ENRICHMENTS: Record<string, ServiceEnrichment> = {
  "web-applications": {
    meta_title: "Custom Web App Development Chennai | MAK Consultancy",
    meta_description:
      "Build fast, SEO-ready React & Django custom web portals and business applications in Chennai with 100% source code ownership from MAK Consultancy.",
    overview:
      "<p>We architect high-speed customer portals, booking engines, and internal operations web applications using React, TypeScript, and Django REST Framework. Every build prioritizes technical SEO, mobile-first responsiveness, and role-based access control.</p><p>Whether replacing fragmented spreadsheets or launching a client-facing hospitality or B2B portal, our Chennai engineering team delivers clean, maintainable code with full repository transfer.</p>",
    features: [
      "Server-rendered or pre-rendered SEO-ready React & TypeScript UI",
      "Role-based admin dashboards with audit trails and exportable reports",
      "Secure Django / PostgreSQL REST APIs with input validation and CSRF protection",
      "Automated Playwright end-to-end tests and CI/CD cloud deployment",
    ],
    benefits: [
      "Faster page loads and higher organic visibility on Google & AI search",
      "100% custom source code and intellectual property ownership",
      "Eliminates manual spreadsheet handoffs across teams and branches",
    ],
    techSlugs: ["react", "typescript", "tailwind-css", "django", "postgresql"],
    delivery_process: [
      "UX & Data Schema Discovery",
      "Interactive Figma Wireframes",
      "Frontend & Django API Sprints",
      "Playwright QA & SEO Audit",
      "Production SSL Launch & Handover",
    ],
    faqs: [
      {
        question: "How long does a custom web application take to build?",
        answer: "Discovery and wireframing take 1–2 weeks, and initial production web portals typically launch within 4–8 weeks depending on integrations and roles.",
      },
      {
        question: "Are MAK web applications optimized for mobile and Google SEO?",
        answer: "Yes. We build mobile-first responsive layouts with semantic HTML, pre-rendered metadata, canonical URLs, and Schema.org structured data.",
      },
      {
        question: "Do we own the full source code once the project ships?",
        answer: "Yes. Upon milestone completion, 100% of custom source code, repository history, and deployment documentation belong to your business.",
      },
    ],
  },
  "mobile-apps": {
    meta_title: "Mobile App Development in Chennai | MAK Consultancy",
    meta_description:
      "Cross-platform Android & iOS mobile apps built with React Native & Flutter in Chennai, featuring offline sync and push alerts by MAK Consultancy.",
    overview:
      "<p>MAK Consultancy Services engineers responsive Android and iOS mobile applications from unified React Native or Flutter codebases, reducing build cost while preserving smooth native performance.</p><p>We connect mobile apps directly to secure Django/FastAPI backends for real-time notifications, offline field synchronization, and seamless App Store and Play Store publishing.</p>",
    features: [
      "Unified iOS and Android builds using React Native or Flutter",
      "Offline-first local caching with automatic conflict-safe sync",
      "Firebase / APNs push notifications and biometric authentication",
      "End-to-end App Store and Google Play release preparation",
    ],
    benefits: [
      "Up to 40% faster launch compared to separate native iOS and Android teams",
      "Consistent user experience across phones and tablets",
      "Real-time operational visibility for field staff and customers",
    ],
    techSlugs: ["react-native", "flutter", "typescript", "fastapi", "postgresql"],
    delivery_process: [
      "Mobile User Journey Mapping",
      "Clickable Mobile Prototypes",
      "Cross-Platform App & API Sprints",
      "Device Lab & Offline Sync QA",
      "Play Store & App Store Launch",
    ],
    faqs: [
      {
        question: "Should we choose React Native or Flutter for our mobile app?",
        answer: "We recommend React Native when sharing TypeScript logic with a React web portal, and Flutter for animation-heavy custom UI—both ship to iOS and Android from one codebase.",
      },
      {
        question: "Can the mobile app work in low-network areas like resorts or logistics routes?",
        answer: "Yes. We implement local encrypted storage and background sync queues so actions queue offline and sync automatically once connectivity returns.",
      },
      {
        question: "Do you handle Google Play and Apple App Store submission?",
        answer: "Yes, we prepare store listings, compliance screenshots, signing keys, and release builds under your organization's developer accounts.",
      },
    ],
  },
  "enterprise-software": {
    meta_title: "Enterprise ERP & Software Engineering | MAK Consultancy",
    meta_description:
      "Custom ERP modules, multi-branch inventory & billing software engineered for scale and security in Chennai by MAK Consultancy Services.",
    overview:
      "<p>Off-the-shelf software often forces growing companies into rigid workflows or expensive per-seat licensing. We build bespoke enterprise resource planning, inventory, procurement, and branch-reporting systems tailored to your exact approval rules.</p><p>Backed by PostgreSQL transactions, Redis caching, and strict role permissions, our enterprise systems scale reliably across multiple locations and departments.</p>",
    features: [
      "Multi-branch inventory, billing, procurement, and GST invoice modules",
      "Granular role-based access control (RBAC) and approval audit logs",
      "High-throughput PostgreSQL schemas with PgBouncer connection pooling",
      "Automated daily encrypted backups and CSV/PDF executive exports",
    ],
    benefits: [
      "Zero recurring per-seat SaaS license bloat as headcount grows",
      "Single source of truth across finance, warehouse, and leadership",
      "Built-in compliance and audit traceability for every transaction",
    ],
    techSlugs: ["python", "django", "postgresql", "redis", "docker"],
    delivery_process: [
      "Department Workflow & ERP Audit",
      "Relational Data & RBAC Blueprint",
      "Modular Backend & Dashboard Build",
      "Parallel Data Migration & UAT",
      "Rollout Training & SLA Support",
    ],
    faqs: [
      {
        question: "Can you migrate data from legacy Tally, Excel, or older ERP tools?",
        answer: "Yes. We write repeatable validation and import scripts to clean and migrate historical customers, SKUs, and invoices without downtime.",
      },
      {
        question: "How do you ensure multi-branch permissions stay secure?",
        answer: "Every query is scoped by branch and role permissions, protected with 2FA admin controls and immutable audit logs.",
      },
      {
        question: "Can new modules be added later without rewriting the system?",
        answer: "Yes. We structure modular Django and PostgreSQL domains so payroll, CRM, or analytics modules plug in cleanly over time.",
      },
    ],
  },
  "api-development": {
    meta_title: "API & Systems Integration Chennai | MAK Consultancy",
    meta_description:
      "Versioned REST & GraphQL APIs, Razorpay/Stripe payment gateways, WhatsApp webhooks & ERP/CRM integrations engineered by MAK Consultancy Services.",
    overview:
      "<p>Disconnected tools create duplicate data entry and missed customer follow-ups. MAK Consultancy Services designs resilient REST and GraphQL API layers that synchronize your website, mobile apps, payment gateways, WhatsApp Business, and CRM/ERP platforms.</p><p>Every endpoint ships with OpenAPI documentation, token/OAuth authentication, rate limiting, and dead-letter retry handling for webhooks.</p>",
    features: [
      "Versioned REST and GraphQL APIs with interactive OpenAPI/Swagger docs",
      "Payment gateway integrations (Razorpay, Stripe, UPI) with webhook verification",
      "Two-way Zoho CRM, WhatsApp Business, and ERP synchronization",
      "Idempotent webhook queues, rate limiting, and structured error telemetry",
    ],
    benefits: [
      "Eliminates manual copy-pasting between website, sales CRM, and billing",
      "Faster partner and mobile client onboarding via clean API contracts",
      "Zero lost payment or booking events during traffic spikes",
    ],
    techSlugs: ["django", "fastapi", "node-js", "postgresql", "redis"],
    delivery_process: [
      "Systems & Payload Contract Mapping",
      "OpenAPI Specification Design",
      "API & Webhook Connector Engineering",
      "Load, Auth & Replay Testing",
      "Monitoring & Version Governance",
    ],
    faqs: [
      {
        question: "Which payment gateways and CRMs can you integrate?",
        answer: "We integrate Razorpay, Stripe, PayU, Zoho CRM, HubSpot, WhatsApp Business APIs, and custom SQL/REST enterprise systems.",
      },
      {
        question: "How do you prevent webhook failures from dropping orders or leads?",
        answer: "We verify cryptographic signatures, store raw events in Redis/PostgreSQL queues, and implement idempotent retries with alerting.",
      },
      {
        question: "Do you provide full API documentation for our internal developers?",
        answer: "Yes, every API ships with OpenAPI/Swagger schemas, sample payloads, and Postman collections.",
      },
    ],
  },
  "ui-ux-design": {
    meta_title: "UI/UX Design & Prototyping Chennai | MAK Consultancy",
    meta_description:
      "Research-backed Figma prototypes, responsive design systems & WCAG 2.1 AA corporate interfaces crafted in Chennai by MAK Consultancy Services.",
    overview:
      "<p>Confusing interfaces kill conversion rates and slow employee onboarding. Our UI/UX practice designs crisp, mobile-first Figma component libraries and clickable user journeys validated before a single line of production code is written.</p><p>We enforce WCAG 2.1 AA contrast, intuitive navigation hierarchies, and responsive layouts tailored for mobile, tablet, and desktop screens.</p>",
    features: [
      "Interactive clickable Figma prototypes for stakeholder sign-off",
      "Reusable design tokens, typography scales, and Tailwind component specs",
      "WCAG 2.1 AA accessibility contrast and keyboard navigation standards",
      "Conversion-focused landing pages, dashboards, and booking flows",
    ],
    benefits: [
      "Catches usability friction early when changes cost hours, not weeks",
      "Higher lead conversion across mobile and tablet visitors",
      "Consistent brand identity across web, SaaS, and mobile apps",
    ],
    techSlugs: ["react", "tailwind-css", "typescript", "nextjs"],
    delivery_process: [
      "User Persona & Funnel Audit",
      "Information Architecture & Wireframes",
      "High-Fidelity Figma Design System",
      "Interactive Prototype Walkthrough",
      "Developer Handoff & UI QA",
    ],
    faqs: [
      {
        question: "Can we review clickable screens before development begins?",
        answer: "Yes. You review and test interactive Figma prototypes across desktop and mobile viewports before engineering sprints start.",
      },
      {
        question: "Do you design dark mode and responsive tablet layouts too?",
        answer: "Yes. Our design systems define light/dark tokens and explicit breakpoints for mobile, tablet, laptop, and wide desktop screens.",
      },
      {
        question: "Can you redesign an existing slow or dated corporate website?",
        answer: "Yes, we modernize legacy interfaces while preserving or improving your existing SEO URL structure and conversion funnels.",
      },
    ],
  },
  "qa-testing": {
    meta_title: "QA & Automated Software Testing | MAK Consultancy Services",
    meta_description:
      "End-to-end Playwright browser tests, Pytest API suites, load testing & security regression pipelines by MAK Consultancy Services.",
    overview:
      "<p>Manual click-testing breaks down as features grow. We establish automated Playwright browser regression suites, Pytest API contract tests, and performance benchmarks wired directly into your GitHub Actions CI/CD pipeline.</p><p>Every pull request is verified across critical user journeys—checkout, bookings, auth, and permissions—before reaching production.</p>",
    features: [
      "Cross-browser end-to-end Playwright suites (mobile, tablet & desktop)",
      "Pytest / Vitest unit and REST API regression coverage",
      "OWASP Top-10 security checks and load/stress concurrency testing",
      "GitHub Actions CI gates blocking broken merges automatically",
    ],
    benefits: [
      "Ships weekly releases confidently without breaking live revenue flows",
      "Cuts production hotfixes and customer-reported regressions",
      "Creates living documentation of expected system behavior",
    ],
    techSlugs: ["python", "django", "typescript", "github-actions", "owasp-zero-trust"],
    delivery_process: [
      "Critical Path & Risk Assessment",
      "Test Plan & Fixture Architecture",
      "Playwright & API Suite Authoring",
      "CI/CD Pipeline Gate Integration",
      "Load Report & Regression Handover",
    ],
    faqs: [
      {
        question: "Can you write automated tests for an existing codebase you didn't build?",
        answer: "Yes. We can audit an existing React, Django, or Node.js application and build an independent Playwright and API regression suite around it.",
      },
      {
        question: "Do you test responsive layouts across mobile and laptop viewports?",
        answer: "Yes. Our Playwright configurations verify key user journeys at mobile, tablet, and desktop viewport widths.",
      },
      {
        question: "How do automated tests fit into our release cycle?",
        answer: "Tests run automatically on every GitHub pull request so regressions are caught before deployment.",
      },
    ],
  },
  "ai-chatbots": {
    meta_title: "WhatsApp & Web AI Chatbots Chennai | MAK Consultancy",
    meta_description:
      "Domain-trained RAG AI chatbots integrated with WhatsApp Business, websites & CRM lead capture in Chennai by MAK Consultancy Services.",
    overview:
      "<p>Generic chatbots frustrate customers with canned dead ends. MAK Consultancy Services builds grounded RAG (Retrieval-Augmented Generation) virtual assistants trained strictly on your SOPs, pricing rules, room inventory, and service catalog.</p><p>Our assistants answer 24/7 across your website and WhatsApp Business API, capture qualified leads, and escalate seamlessly to human staff when needed.</p>",
    features: [
      "Grounded RAG retrieval with strict citation and anti-hallucination guardrails",
      "Unified WhatsApp Business API and responsive website chat widget",
      "Automatic lead qualification synced to CRM, email, and Slack/WhatsApp alerts",
      "Seamless human-agent handoff with full conversation transcript",
    ],
    benefits: [
      "Instant sub-5-second responses to customer enquiries 24/7",
      "Captures after-hours bookings and leads that otherwise bounce to competitors",
      "Reduces repetitive L1 support load on your sales and front-desk teams",
    ],
    techSlugs: ["python", "langchain", "llm-apis", "fastapi", "redis"],
    delivery_process: [
      "FAQ, SOP & Guardrail Discovery",
      "Knowledge Chunking & Vector Indexing",
      "Prompt, RAG & CRM Webhook Build",
      "Hallucination & Edge-Case Evaluation",
      "Live Widget & WhatsApp Deployment",
    ],
    faqs: [
      {
        question: "How do you stop the AI chatbot from inventing wrong prices or policies?",
        answer: "We use grounded RAG retrieval with strict system instructions and fallback rules so the assistant only answers from your approved documents and escalates unknowns.",
      },
      {
        question: "Can one AI assistant work on both our website and WhatsApp?",
        answer: "Yes. Using MAK AssistAI architecture, a single knowledge base powers both your web chat box and WhatsApp Business channel.",
      },
      {
        question: "Which LLM models do you support?",
        answer: "We integrate Google Gemini APIs, OpenAI, and fast open-weight models via FastAPI and LangChain depending on latency and privacy requirements.",
      },
    ],
  },
  "workflow-automation": {
    meta_title: "Business Workflow Automation Chennai | MAK Consultancy",
    meta_description:
      "Automate approvals, GST invoicing, lead routing & cross-app tasks with AI & API orchestration in Chennai by MAK Consultancy Services.",
    overview:
      "<p>Manual copy-pasting between enquiry forms, WhatsApp, spreadsheets, and billing software wastes hours every day. We build event-driven workflow automation pipelines that route leads, generate invoices, notify managers, and update dashboards automatically.</p><p>Using Python workers, FastAPI webhooks, and queue retries, every business event executes reliably and leaves an auditable trail.</p>",
    features: [
      "Automated lead capture, scoring, and instant team notifications",
      "Multi-step approval routing with email and WhatsApp action links",
      "Automated PDF invoice/quote generation and ledger synchronization",
      "Dead-letter queues, retry policies, and failure alerting",
    ],
    benefits: [
      "Cuts operational turnaround from hours or days to seconds",
      "Eliminates forgotten follow-ups and manual data-entry errors",
      "Frees staff from repetitive admin work without increasing headcount",
    ],
    techSlugs: ["python", "fastapi", "django", "redis", "postgresql"],
    delivery_process: [
      "Bottleneck & Handoff Mapping",
      "Trigger & Exception Architecture",
      "API & Queue Automation Build",
      "Dry-Run Shadow Validation",
      "Production Rollout & Monitoring",
    ],
    faqs: [
      {
        question: "What workflows give the fastest ROI when automated?",
        answer: "Enquiry-to-CRM lead routing, automated quotation/invoice PDFs, booking confirmations, and inventory low-stock alerts typically deliver immediate time savings.",
      },
      {
        question: "Do we need to replace our existing CRM or accounting software?",
        answer: "No. We connect your existing tools via APIs and webhooks so teams keep working in familiar software while manual handoffs disappear.",
      },
      {
        question: "What happens if a third-party app temporarily goes offline?",
        answer: "Our Redis-backed job queues automatically retry with backoff and alert administrators if manual intervention is ever needed.",
      },
    ],
  },
  "machine-learning": {
    meta_title: "Machine Learning Solutions India | MAK Consultancy Services",
    meta_description:
      "Custom demand forecasting, churn scoring & predictive analytics built on your operational data in Python & PyTorch by MAK Consultancy.",
    overview:
      "<p>Historical transaction and booking logs hold actionable signals that standard BI charts miss. Our ML engineers build practical forecasting, propensity scoring, and anomaly-detection models trained on your PostgreSQL and operational datasets.</p><p>We wrap every model in monitored FastAPI inference endpoints with clear confidence scores and business dashboards.</p>",
    features: [
      "Seasonal demand, occupancy, and inventory forecasting models",
      "Customer churn risk and repeat-purchase propensity scoring",
      "Automated model evaluation, drift monitoring, and scheduled retraining",
      "Explainable feature importance views for business decision-makers",
    ],
    benefits: [
      "Reduces stockouts and over-ordering with data-backed forecasts",
      "Helps retention teams act before high-value accounts churn",
      "Turns years of raw operational records into measurable margin gains",
    ],
    techSlugs: ["python", "pytorch", "fastapi", "postgresql"],
    delivery_process: [
      "Data Readiness & Feature Audit",
      "Baseline & Benchmark Modeling",
      "PyTorch / Sklearn Training & Tuning",
      "FastAPI Inference & Dashboard Sync",
      "Drift Monitoring & Retraining",
    ],
    faqs: [
      {
        question: "How much historical data is needed for demand forecasting or churn models?",
        answer: "Typically 12–24 months of clean transaction or booking records is enough for reliable baseline models; we assess data quality during a 1-week audit.",
      },
      {
        question: "Where are our models and company data hosted?",
        answer: "Models run inside your dedicated cloud VPC or private servers—your proprietary operational data is never shared to train public models.",
      },
      {
        question: "How do non-technical managers use the predictions?",
        answer: "Predictions appear directly inside clean web dashboards, daily email digests, or CRM priority queues rather than raw notebooks.",
      },
    ],
  },
  "computer-vision": {
    meta_title: "Computer Vision & OCR AI Systems | MAK Consultancy Services",
    meta_description:
      "Automated visual quality inspection, OCR invoice parsing & smart camera analytics built with PyTorch by MAK Consultancy Services.",
    overview:
      "<p>Manual visual inspection and paper-document data entry are slow and error-prone. MAK Consultancy Services builds custom computer vision pipelines for defect detection, barcode/label verification, and high-accuracy OCR extraction from receipts, IDs, and packing slips.</p><p>Models can run in the cloud or on edge GPU hardware for low-latency factory and warehouse checks.</p>",
    features: [
      "Surface defect and packaging inspection models using PyTorch",
      "Structured OCR extraction for invoices, bills, and KYC documents",
      "Confidence thresholds with human-review queues for edge cases",
      "Edge or cloud GPU container deployment with REST inference APIs",
    ],
    benefits: [
      "Catches manufacturing and packaging defects consistently 24/7",
      "Eliminates manual re-typing of supplier bills and delivery challans",
      "Creates searchable visual audit logs for compliance",
    ],
    techSlugs: ["python", "pytorch", "fastapi", "docker", "aws"],
    delivery_process: [
      "Sample Image & Lighting Audit",
      "Annotation & Dataset Curation",
      "Vision Model Training & Validation",
      "Edge / API Pipeline Integration",
      "Shop-Floor Calibration & Handover",
    ],
    faqs: [
      {
        question: "Can computer vision inspect products on an active conveyor or workstation?",
        answer: "Yes. After assessing camera resolution and lighting, we deploy optimized inference models capable of real-time pass/fail flagging.",
      },
      {
        question: "How accurate is OCR on scanned Indian GST invoices or handwritten slips?",
        answer: "Printed GST invoices achieve very high field extraction accuracy; low-confidence fields are automatically routed to a quick one-click human verification queue.",
      },
      {
        question: "Do we need expensive hardware to get started?",
        answer: "Pilot validation runs on cloud GPUs first, and production inference can use compact edge GPUs or serverless cloud endpoints.",
      },
    ],
  },
  "nlp-solutions": {
    meta_title: "NLP & Document Intelligence AI | MAK Consultancy Services",
    meta_description:
      "Contract clause extraction, multilingual ticket routing & enterprise RAG knowledge search built by MAK Consultancy Services in Chennai.",
    overview:
      "<p>Critical company knowledge is often buried across thousands of PDFs, contracts, SOP manuals, and support tickets. Our NLP & Document Intelligence pipelines parse, classify, and index unstructured text into fast semantic search and structured JSON records.</p><p>Teams retrieve exact answers with page-level citations in seconds instead of hunting across shared drives.</p>",
    features: [
      "Automated PDF, DOCX, and email entity/clause extraction",
      "Semantic enterprise search with source-document citations",
      "Ticket classification, sentiment detection, and priority routing",
      "Multilingual support tuned for Indian and global business workflows",
    ],
    benefits: [
      "Cuts contract and SOP review time dramatically",
      "Accelerates onboarding for new support and operations hires",
      "Routes urgent customer complaints to senior staff automatically",
    ],
    techSlugs: ["python", "langchain", "llm-apis", "fastapi", "postgresql"],
    delivery_process: [
      "Document Corpus & Taxonomy Audit",
      "Parsing & Embedding Pipeline Setup",
      "Extraction & Search UI Engineering",
      "Accuracy & Citation Benchmarking",
      "Access-Controlled Deployment",
    ],
    faqs: [
      {
        question: "Can employees only search documents they are permitted to view?",
        answer: "Yes. We enforce document-level role permissions before retrieval so confidential HR or finance files never surface to unauthorized users.",
      },
      {
        question: "What file formats can the NLP pipeline ingest?",
        answer: "PDF (text and scanned via OCR), Word (.docx), spreadsheets, HTML knowledge bases, and email threads.",
      },
      {
        question: "How do you measure accuracy before going live?",
        answer: "We benchmark precision and recall on a golden test set of your actual documents before production rollout.",
      },
    ],
  },
  rpa: {
    meta_title: "Robotic Process Automation (RPA) | MAK Consultancy Services",
    meta_description:
      "Unattended RPA bots automating legacy desktop portals, Excel reconciliations & repetitive back-office tasks by MAK Consultancy Services.",
    overview:
      "<p>Not every legacy vendor portal or government/banking system offers a clean REST API. Our RPA engineers build reliable unattended bots that automate browser uploads, report downloads, Excel reconciliations, and legacy desktop entries on schedule.</p><p>Each bot runs inside isolated containers with screenshot error logging and instant alert notifications.</p>",
    features: [
      "Scheduled browser and portal automation with Playwright/Python",
      "Automated multi-sheet Excel & CSV reconciliation and validation",
      "Screenshot capture, step logs, and exception alerting on DOM changes",
      "Hybrid RPA + API orchestration where partial APIs exist",
    ],
    benefits: [
      "Eliminates late-night manual portal uploads and reconciliation errors",
      "Delivers automation ROI without replacing legacy third-party systems",
      "Runs reliably on schedules with auditable execution logs",
    ],
    techSlugs: ["python", "typescript", "docker", "github-actions"],
    delivery_process: [
      "Screen-Recording & Rule Capture",
      "Bot Resilience & Selector Design",
      "Automated Script & Retry Build",
      "Sandbox Dry-Run Verification",
      "Scheduled Runner & Alerting Setup",
    ],
    faqs: [
      {
        question: "What happens if a third-party website changes its layout?",
        answer: "Our bots capture failure screenshots and immediately alert your team so selectors can be updated cleanly without silent data loss.",
      },
      {
        question: "Is RPA better than an API integration?",
        answer: "We always prefer APIs when available for speed and stability; RPA is ideal when a legacy portal or vendor has no API.",
      },
      {
        question: "Can RPA bots run on a daily schedule automatically?",
        answer: "Yes. Bots run unattended on scheduled cloud runners and email or WhatsApp a daily completion summary.",
      },
    ],
  },
  "proprietary-saas": {
    meta_title: "Multi-Tenant SaaS Platform Engineering | MAK Consultancy",
    meta_description:
      "Engineer scalable multi-tenant SaaS platforms with tenant isolation, RBAC & subscription billing in Chennai by MAK Consultancy Services.",
    overview:
      "<p>Turning domain expertise into a recurring-revenue SaaS product requires careful tenant isolation, role management, onboarding automation, and billing integration from day one. MAK Consultancy Services architects full-stack multi-tenant SaaS platforms engineered for reliability and rapid feature iteration.</p><p>We build modular React + Django/Node + PostgreSQL platforms ready for hundreds of independent customer workspaces.</p>",
    features: [
      "Row-level or schema-based PostgreSQL tenant isolation",
      "Self-serve workspace onboarding, custom domains, and team invites",
      "Subscription tier entitlements, usage metering, and billing webhooks",
      "Super-admin telemetry, tenant health, and impersonation support tools",
    ],
    benefits: [
      "Prevents costly cross-tenant data leaks and architectural rewrites",
      "Supports tiered B2B pricing and rapid customer onboarding",
      "Gives founders full source code ownership and cloud portability",
    ],
    techSlugs: ["react", "typescript", "django", "postgresql", "redis", "aws"],
    delivery_process: [
      "Tenant Model & Entitlement Design",
      "UI/UX Workspace Prototyping",
      "Multi-Tenant Core & Billing Sprints",
      "Security & Isolation Penetration QA",
      "Production Launch & Telemetry",
    ],
    faqs: [
      {
        question: "How do you keep different SaaS customers' data strictly isolated?",
        answer: "We enforce tenant context at the middleware, ORM query manager, and PostgreSQL index layers backed by automated cross-tenant access tests.",
      },
      {
        question: "Can we launch with a modular monolith before splitting microservices?",
        answer: "Yes—in fact we recommend a clean modular monolith first so you move fast without distributed-system overhead.",
      },
      {
        question: "Do you support custom enterprise subdomains like client.yourapp.com?",
        answer: "Yes, we configure wildcard SSL routing and tenant resolution by subdomain or custom CNAME.",
      },
    ],
  },
  "mvp-development": {
    meta_title: "SaaS MVP Development Agency Chennai | MAK Consultancy",
    meta_description:
      "Launch an investor-ready, scalable SaaS or mobile MVP in weeks without technical debt—engineered in Chennai by MAK Consultancy Services.",
    overview:
      "<p>Early-stage founders need to validate real customer willingness to pay quickly—without building throwaway spaghetti code that has to be scrapped after ten customers sign up. Our MVP studio narrows scope to your core value loop and ships a clean, production-grade v1.</p><p>Built on proven React, Django/FastAPI, and PostgreSQL foundations, your MVP transitions smoothly into multi-tenant scale.</p>",
    features: [
      "Focused 1-week scope workshop prioritizing revenue-critical features",
      "Clickable Figma prototype followed by rapid 4–6 week build sprints",
      "Production auth, analytics, payment capture, and admin console included",
      "Clean modular codebase built for post-launch iteration",
    ],
    benefits: [
      "Reaches early adopters and investors months faster",
      "Avoids burning capital on non-essential edge features before validation",
      "Zero throwaway rewrite needed as traction grows",
    ],
    techSlugs: ["react", "typescript", "tailwind-css", "django", "postgresql"],
    delivery_process: [
      "MVP Scope & Hypothesis Workshop",
      "Clickable Prototype Validation",
      "2-Week Agile Build Sprints",
      "Early-Adopter Beta Launch",
      "Analytics Review & v2 Roadmap",
    ],
    faqs: [
      {
        question: "How fast can MAK build a working SaaS MVP?",
        answer: "Most focused MVPs go from scoping workshop to live beta release in 4 to 8 weeks.",
      },
      {
        question: "Will we have to throw away the MVP code when we scale?",
        answer: "No. We use production TypeScript, Django/FastAPI, and PostgreSQL with clean test coverage so v2 builds directly on v1.",
      },
      {
        question: "Can MAK help non-technical founders define the MVP feature scope?",
        answer: "Yes. Founder ArunKumar Manimaran leads scoping sessions directly to trim bloat and protect your launch timeline and budget.",
      },
    ],
  },
  "white-label-solutions": {
    meta_title: "White-Label Software Solutions India | MAK Consultancy",
    meta_description:
      "Customizable, brandable white-label ERP, AI chatbot & booking platforms ready for B2B partners and agencies by MAK Consultancy Services.",
    overview:
      "<p>Agencies, vertical consultants, and regional IT resellers can expand their product offering immediately without spending a year on R&D. MAK Consultancy Services provides customizable white-label deployments of our ERP, hospitality booking, and AI assistant platforms under your brand.</p><p>We configure custom themes, domains, email senders, and dedicated support SLAs behind NDA protection.</p>",
    features: [
      "Full brand theming: your logo, domain, color palette, and email identity",
      "Configurable feature flags and client pricing tiers per partner account",
      "NDA-protected white-label engineering and L2/L3 technical support",
      "Dedicated cloud VPC or multi-client partner management console",
    ],
    benefits: [
      "Launches new SaaS revenue streams in weeks instead of 12 months",
      "Retains complete client relationship under your own brand",
      "Backed by MAK engineering upgrades and security patches",
    ],
    techSlugs: ["react", "django", "postgresql", "docker", "aws"],
    delivery_process: [
      "Partner Branding & Scope Alignment",
      "White-Label Environment Provisioning",
      "Custom Feature & Domain Setup",
      "Partner Sales & Demo Enablement",
      "Ongoing L2/L3 Engineering SLA",
    ],
    faqs: [
      {
        question: "Which MAK products are available as white-label platforms?",
        answer: "MAK PulseOps ERP, MAK AssistAI Omnichannel, and MAK StayFlow Hospitality Suite are all available for white-label partner deployment.",
      },
      {
        question: "Can we customize modules for a specific industry niche?",
        answer: "Yes. Our engineering team can add industry-specific fields, reports, and third-party API connectors on top of the core platform.",
      },
      {
        question: "Do you sign strict NDAs with agency and reseller partners?",
        answer: "Yes. Every white-label and client alliance engagement is covered by mutual NDA and non-solicitation terms.",
      },
    ],
  },
  "subscription-platforms": {
    meta_title: "Subscription & GST Billing Software | MAK Consultancy",
    meta_description:
      "Tiered SaaS plans, usage metering, Razorpay/Stripe webhooks & GST-compliant invoicing portals engineered by MAK Consultancy Services.",
    overview:
      "<p>Billing errors and failed renewals silently erode SaaS margins. We build robust subscription, plan-entitlement, usage-metering, and GST/Stripe invoicing systems integrated cleanly into your product dashboard.</p><p>Customers can upgrade seats, download tax-ready PDF invoices, and manage payment methods via a clean self-service billing portal.</p>",
    features: [
      "Monthly/annual plans, seat-based pricing, and metered usage tracking",
      "Razorpay and Stripe subscription webhooks with dunning retry logic",
      "Automated GST-compliant PDF invoice generation and email delivery",
      "Customer self-service portal for upgrades, cancellations, and receipts",
    ],
    benefits: [
      "Recovers involuntary churn from expired cards via automated dunning",
      "Saves finance teams hours of manual monthly invoice reconciliation",
      "Enforces plan limits cleanly across API and UI features",
    ],
    techSlugs: ["react", "typescript", "django", "postgresql", "redis"],
    delivery_process: [
      "Pricing Tier & Tax Rule Mapping",
      "Gateway & Webhook Architecture",
      "Entitlement & Invoice Engine Build",
      "Sandbox Billing Cycle Simulation",
      "Live Rollout & Finance Handover",
    ],
    faqs: [
      {
        question: "Can the billing engine handle both Indian GST and international USD/Stripe plans?",
        answer: "Yes. We configure multi-currency pricing with Razorpay for domestic INR/UPI/GST flows and Stripe for international card subscriptions.",
      },
      {
        question: "How are mid-cycle plan upgrades or downgrades handled?",
        answer: "We support prorated upgrades, scheduled end-of-cycle downgrades, and instant feature entitlement updates via webhook events.",
      },
      {
        question: "Do customers get downloadable PDF invoices automatically?",
        answer: "Yes, every successful renewal generates a branded PDF invoice emailed to the billing contact and stored in their portal.",
      },
    ],
  },
  "cloud-migration": {
    meta_title: "Cloud Migration AWS Azure GCP Chennai | MAK Consultancy",
    meta_description:
      "Zero-downtime cloud migrations to AWS, Azure & GCP with RDS databases, containerization & cost optimization by MAK Consultancy Services.",
    overview:
      "<p>Running business-critical applications on fragile single-server VPS instances or outdated on-premise hardware invites downtime and scaling bottlenecks. MAK Consultancy Services executes phased, zero-downtime migrations to AWS, Microsoft Azure, or Google Cloud Platform.</p><p>We right-size compute, move databases to managed RDS/PostgreSQL, and eliminate wasted cloud spend.</p>",
    features: [
      "Infrastructure & cloud cost audit prior to migration",
      "Managed PostgreSQL/RDS setup with private VPC networking and SSL",
      "Blue-green DNS cutover plan for near-zero customer downtime",
      "Infrastructure-as-Code templates and post-migration cost tuning",
    ],
    benefits: [
      "Eliminates single points of failure during peak traffic",
      "Cuts recurring cloud waste through right-sized compute and caching",
      "Improves compliance, backup durability, and regional latency",
    ],
    techSlugs: ["aws", "docker", "kubernetes", "postgresql", "redis"],
    delivery_process: [
      "Workload & Cost Audit",
      "Target VPC & Database Architecture",
      "Staging Migration & Smoke Testing",
      "Low-Downtime Production Cutover",
      "Cost Tuning & Runbook Handover",
    ],
    faqs: [
      {
        question: "Will our live website or ERP go offline during cloud migration?",
        answer: "We rehearse migrations in staging and use database replication plus blue-green DNS cutovers to keep downtime to near zero.",
      },
      {
        question: "Which cloud providers do you work with?",
        answer: "We support AWS, Microsoft Azure, Google Cloud Platform (GCP), DigitalOcean, and Railway depending on budget and compliance needs.",
      },
      {
        question: "Can you reduce our existing AWS bill during migration?",
        answer: "Yes. Identifying oversized instances, unattached volumes, and missing Redis caching commonly lowers monthly spend.",
      },
    ],
  },
  "devops-cicd": {
    meta_title: "DevOps & CI/CD Pipeline Engineering | MAK Consultancy",
    meta_description:
      "Automated GitHub Actions CI/CD, Docker containers, Kubernetes orchestration & blue-green zero-downtime deployments by MAK Consultancy.",
    overview:
      "<p>Manual SSH deployments and unrepeatable server edits cause outages. We containerize your frontend, backend, and worker tiers with Docker and build automated GitHub Actions CI/CD pipelines that lint, test, scan, and deploy reliably on every approved release.</p><p>Rollback to a previous healthy build takes seconds rather than hours of panic.</p>",
    features: [
      "Reproducible multi-stage Dockerfiles for React, Django, FastAPI & Node",
      "GitHub Actions CI/CD with automated tests and container security scans",
      "Blue-green or rolling deployments with automated health checks",
      "Centralized logs, uptime probes, and instant Slack/email deploy alerts",
    ],
    benefits: [
      "Lets engineering teams ship safely multiple times per week",
      "Eliminates 'works on my machine' environment mismatches",
      "Cuts mean-time-to-recovery (MTTR) with instant rollbacks",
    ],
    techSlugs: ["docker", "kubernetes", "github-actions", "aws"],
    delivery_process: [
      "Build & Release Bottleneck Review",
      "Docker & Environment Standardization",
      "GitHub Actions Pipeline Engineering",
      "Staging & Rollback Drill",
      "Production Rollout & Team Training",
    ],
    faqs: [
      {
        question: "Do small teams need Kubernetes, or is Docker Compose / ECS simpler?",
        answer: "We match orchestration to your scale—many growing teams run faster and cheaper on Docker + ECS/managed containers before needing Kubernetes.",
      },
      {
        question: "How are secrets and .env keys managed in CI/CD?",
        answer: "Secrets are stored encrypted in GitHub Environments or cloud secret managers—never committed to Git repositories.",
      },
      {
        question: "Can you set up separate staging and production environments?",
        answer: "Yes, every pipeline separates preview/staging deployments from protected production releases.",
      },
    ],
  },
  "managed-it-support": {
    meta_title: "Managed IT Support & 24/7 SRE Chennai | MAK Consultancy",
    meta_description:
      "SLA-backed 24/7 uptime monitoring, OS & dependency patching, database tuning & incident response in Chennai by MAK Consultancy Services.",
    overview:
      "<p>Software needs continuous care after launch—OS security patches, SSL renewals, database vacuuming, dependency updates, and rapid incident response. Our Managed IT & Site Reliability Engineering (SRE) retainers keep your production systems healthy around the clock.</p><p>We monitor uptime, latency, disk usage, and error rates proactively so issues are resolved before users notice.</p>",
    features: [
      "24/7 synthetic uptime, latency, SSL, and error-rate alerting",
      "Scheduled security patching, dependency upgrades, and Nginx/DB tuning",
      "Defined SLA response tiers with direct escalation channels",
      "Monthly infrastructure health, performance, and capacity reports",
    ],
    benefits: [
      "Protects revenue and customer trust with 99.9%-oriented architecture",
      "Gives startups senior SRE coverage without hiring full-time ops staff",
      "Predictable monthly retainer with clear accountability",
    ],
    techSlugs: ["aws", "docker", "postgresql", "redis", "owasp-zero-trust"],
    delivery_process: [
      "Baseline Infrastructure & Log Audit",
      "Telemetry, Alerts & SLA Onboarding",
      "Hardening & Patch Automation",
      "Monthly Health & Capacity Reviews",
    ],
    faqs: [
      {
        question: "Can you manage servers and apps built by a previous vendor?",
        answer: "Yes. We begin with a structured onboarding audit to document servers, backups, and code health before assuming SLA coverage.",
      },
      {
        question: "How do we report urgent issues or outages?",
        answer: "Retainer clients get automated uptime monitoring plus direct escalation via priority email, phone (+91 9176371996), and WhatsApp.",
      },
      {
        question: "Are database maintenance and security updates included?",
        answer: "Yes, scheduled dependency patches, PostgreSQL index checks, and SSL renewals are built into our monthly maintenance cadence.",
      },
    ],
  },
  "cybersecurity-monitoring": {
    meta_title: "Cybersecurity & OWASP Hardening Chennai | MAK Consultancy",
    meta_description:
      "Protect web apps and cloud workloads with 2FA, WAF, CSP headers, vulnerability scans & OWASP Zero-Trust audits by MAK Consultancy Services.",
    overview:
      "<p>A single misconfigured admin portal, exposed API key, or SQL injection flaw can compromise customer trust overnight. MAK Consultancy Services hardens your applications and cloud edge against OWASP Top-10 risks using Zero-Trust access principles.</p><p>We remediate vulnerabilities directly in code and server headers—not just with a generic PDF scan.</p>",
    features: [
      "OWASP Top-10 code, auth, and API endpoint security review",
      "2FA admin enforcement, rate limiting, and brute-force lockouts",
      "Strict Content-Security-Policy (CSP), HSTS, and WAF edge rules",
      "Automated dependency CVE scanning and secret-leak prevention",
    ],
    benefits: [
      "Reduces breach surface across customer portals and admin backends",
      "Accelerates enterprise client security questionnaires and vendor sign-off",
      "Actionable code fixes delivered alongside audit findings",
    ],
    techSlugs: ["owasp-zero-trust", "django", "aws", "github-actions"],
    delivery_process: [
      "Threat Surface & Config Audit",
      "Automated + Manual Vulnerability Testing",
      "Prioritized Remediation Sprints",
      "CSP, WAF & 2FA Verification",
      "Executive Security Posture Report",
    ],
    faqs: [
      {
        question: "Do you only hand over a vulnerability report, or do you fix the issues too?",
        answer: "We do both—providing prioritized remediation guidance and implementing the code, header, and cloud fixes directly if needed.",
      },
      {
        question: "What common security gaps do you check on Django and React apps?",
        answer: "We check broken object-level authorization (IDOR), exposed secrets, missing rate limits, weak CSP/CORS headers, and unpatched dependencies.",
      },
      {
        question: "How fast can a security hardening sprint be completed?",
        answer: "An initial posture audit and critical hardening fixes typically complete within 1–2 weeks.",
      },
    ],
  },
  "backup-disaster-recovery": {
    meta_title: "Backup & Disaster Recovery Services | MAK Consultancy",
    meta_description:
      "Automated encrypted PostgreSQL backups, cross-region cloud replication & tested RPO/RTO recovery drills by MAK Consultancy Services.",
    overview:
      "<p>Untested backups are not backups—many companies only discover corrupted snapshots during a crisis. We implement automated, encrypted database and media backups with cross-region off-site replication and scheduled restore verification drills.</p><p>Your leadership gets documented Recovery Point Objectives (RPO) and Recovery Time Objectives (RTO) backed by proven runbooks.</p>",
    features: [
      "Encrypted daily PostgreSQL (pg_dump / WAL) and object-storage backups",
      "Cross-region cloud replication isolated from primary admin keys",
      "Periodic automated restore drills into isolated verification databases",
      "Documented RPO/RTO runbooks for rapid disaster recovery",
    ],
    benefits: [
      "Protects against ransomware, accidental drops, and regional outages",
      "Proves backups actually restore cleanly before an emergency happens",
      "Meets enterprise and compliance data-durability expectations",
    ],
    techSlugs: ["postgresql", "aws", "docker", "owasp-zero-trust"],
    delivery_process: [
      "RPO/RTO & Critical Data Inventory",
      "Encrypted Backup & Replication Setup",
      "Isolated Restore Verification Drill",
      "Runbook & Alerting Handover",
    ],
    faqs: [
      {
        question: "How do you protect backups if a primary server is compromised?",
        answer: "Backups are encrypted and pushed to separate write-once/versioned storage buckets with restricted deletion policies.",
      },
      {
        question: "How often do you test restoring from backups?",
        answer: "We configure automated or quarterly restore verification drills so you know exact restore times and data integrity.",
      },
      {
        question: "Does this cover both databases and uploaded user files?",
        answer: "Yes. We back up PostgreSQL databases as well as S3/media buckets and configuration manifests.",
      },
    ],
  },
  "technology-audits": {
    meta_title: "Technology & Architecture Audits India | MAK Consultancy",
    meta_description:
      "Independent codebase, PostgreSQL performance, OWASP security & cloud spend audits with prioritized remediation by MAK Consultancy Services.",
    overview:
      "<p>Before scaling traffic, onboarding enterprise clients, or acquiring/inheriting software from a previous vendor, leadership needs an honest technical diagnosis. MAK Consultancy Services conducts fixed-sprint architecture audits across code quality, database queries, security posture, and cloud costs.</p><p>You receive a clear, jargon-free executive scorecard and an actionable 30/60/90-day remediation roadmap.</p>",
    features: [
      "Deep review of frontend, backend API, and relational database bottlenecks",
      "SQL slow-query profiling, N+1 detection, and indexing recommendations",
      "Security, backup, and CI/CD maturity assessment",
      "Prioritized 30/60/90-day technical debt and cloud-cost action plan",
    ],
    benefits: [
      "Prevents expensive outages and wrong technology rewrites",
      "Gives non-technical founders objective visibility into vendor code quality",
      "Uncovers immediate performance and cloud-cost quick wins",
    ],
    techSlugs: ["react", "django", "postgresql", "aws", "owasp-zero-trust"],
    delivery_process: [
      "Repo, Cloud & Metrics Access",
      "Automated Static & Query Profiling",
      "Manual Architect Code Review",
      "Executive Findings & Roadmap Readout",
    ],
    faqs: [
      {
        question: "How long does a fixed-sprint architecture audit take?",
        answer: "Most codebase and cloud audits complete within 5 to 10 business days, ending with a live leadership walkthrough.",
      },
      {
        question: "Will our current developers feel attacked during an audit?",
        answer: "No—our reviews are constructive, objective, and focused on measurable reliability, security, and velocity improvements.",
      },
      {
        question: "Can MAK also execute the recommended fixes after the audit?",
        answer: "Yes. You can execute the roadmap with your internal team or engage MAK for targeted remediation sprints.",
      },
    ],
  },
  "digital-strategy": {
    meta_title: "Digital Strategy & IT Roadmapping | MAK Consultancy Services",
    meta_description:
      "Executive 12–36 month IT roadmaps aligning custom software, AI automation & SaaS investments with ROI—led by ArunKumar Manimaran.",
    overview:
      "<p>Buying disconnected tools without a unified architecture wastes budget and frustrates staff. Our Digital Strategy & Roadmapping engagements pair directly with Founder & MD ArunKumar Manimaran (B.Tech., MS (USA)) to align technology investments with 12–36 month revenue and efficiency goals.</p><p>We evaluate build-vs-buy decisions, vendor consolidation, and phased AI adoption with realistic budgets.</p>",
    features: [
      "Build-vs-buy evaluation across SaaS, ERP, and custom engineering",
      "Phased 12–36 month technology & AI adoption roadmap",
      "Realistic budget, timeline, and ROI milestone modeling",
      "Vendor selection criteria and RFP technical specification authoring",
    ],
    benefits: [
      "Prevents costly shelfware and disconnected software silos",
      "Gives boards and founders clear phased execution milestones",
      "Senior US-MS and engineering leadership perspective on demand",
    ],
    techSlugs: ["react", "django", "aws", "llm-apis"],
    delivery_process: [
      "Executive Goal & Pain-Point Interviews",
      "Current Systems & Spend Inventory",
      "Build-vs-Buy Option Modeling",
      "Phased Roadmap & Budget Presentation",
    ],
    faqs: [
      {
        question: "Who is Digital Strategy & Roadmapping designed for?",
        answer: "Founders, MDs, and growing SMEs planning major software, ERP, or AI automation investments who want senior technical guidance before committing budget.",
      },
      {
        question: "Are we locked into hiring MAK for implementation afterward?",
        answer: "Not at all. The roadmap and RFP specifications belong 100% to you and can be executed with any team.",
      },
      {
        question: "Can we start with a 30 or 60-minute consultation first?",
        answer: "Yes—you can book an initial 30/60-minute consultation on our Contact page to test fit.",
      },
    ],
  },
  "erp-crm-implementation": {
    meta_title: "ERP & CRM Implementation Chennai | MAK Consultancy Services",
    meta_description:
      "Custom ERP & CRM configuration, clean data migration & automated WhatsApp/billing workflows in Chennai by MAK Consultancy Services.",
    overview:
      "<p>Many ERP and CRM rollouts fail not because of software bugs, but because fields, permissions, and legacy data migration do not match real daily operations. We configure, customize, and integrate ERP and CRM platforms—including MAK PulseOps ERP and Zoho integrations—around how your team actually sells and fulfills orders.</p><p>Clean migration, role-based dashboards, and hands-on staff training ensure adoption sticks.</p>",
    features: [
      "Custom pipeline stages, inventory SKUs, and GST billing configuration",
      "Validated data cleansing and migration from legacy spreadsheets",
      "WhatsApp, website enquiry, and accounting webhook integrations",
      "Role-specific SOP guides and live team onboarding sessions",
    ],
    benefits: [
      "High team adoption with fewer workarounds in external spreadsheets",
      "Real-time pipeline and stock visibility for leadership",
      "Clean, reliable historical customer data from day one",
    ],
    techSlugs: ["django", "postgresql", "react", "redis"],
    delivery_process: [
      "Sales & Operations Field Mapping",
      "Sandbox Configuration & Custom Bridges",
      "Historical Data Cleansing & Trial Import",
      "Team Training & Live Go-Live Support",
    ],
    faqs: [
      {
        question: "Can you connect our website contact forms directly into our CRM?",
        answer: "Yes. Every web enquiry, quote request, and WhatsApp lead can flow straight into CRM stages with instant team alerts.",
      },
      {
        question: "How do you avoid messy duplicate records during migration?",
        answer: "We run automated deduplication, phone/email normalization, and staging validation checks before final cutover.",
      },
      {
        question: "Do you provide post-launch training for non-technical staff?",
        answer: "Yes, we deliver role-based walkthroughs and concise SOP documentation tailored to sales, operations, and finance teams.",
      },
    ],
  },
  "process-optimization": {
    meta_title: "Process Optimization & Change Management | MAK Consultancy",
    meta_description:
      "Map operational bottlenecks, digitize SOPs & guide smooth team software adoption in Tamil Nadu with MAK Consultancy Services.",
    overview:
      "<p>Digitizing a broken manual process only creates faster confusion. Before introducing automation or custom software, MAK Consultancy Services maps your end-to-end operational bottlenecks, eliminates redundant approvals, and standardizes SOPs.</p><p>We pair technical delivery with practical change management so teams embrace new tools with confidence.</p>",
    features: [
      "Value-stream mapping to uncover delays, rework, and handoff gaps",
      "Standard Operating Procedure (SOP) digitization and role clarity",
      "Phased rollout checklists, pilot cohorts, and adoption KPIs",
      "Targeted automation recommendations backed by time-saved estimates",
    ],
    benefits: [
      "Cuts operational waste before investing in custom code",
      "Reduces staff pushback during digital transformation",
      "Creates repeatable, scalable processes across branches",
    ],
    techSlugs: ["python", "django", "react", "llm-apis"],
    delivery_process: [
      "Shadowing & Bottleneck Interviews",
      "As-Is vs To-Be Workflow Blueprint",
      "SOP Digitization & Pilot Rollout",
      "Adoption Review & Automation Handoff",
    ],
    faqs: [
      {
        question: "How does process optimization differ from software development?",
        answer: "Process optimization fixes the underlying workflow rules, roles, and bottlenecks first so any software or automation built afterward delivers maximum ROI.",
      },
      {
        question: "Can this help multi-location hospitality, retail, or manufacturing teams?",
        answer: "Yes. Standardizing SOPs across branches is especially impactful for resorts, restaurant chains, warehouses, and growing offices.",
      },
      {
        question: "What deliverables do we receive at the end?",
        answer: "You receive clear workflow diagrams, digitized SOP playbooks, KPI dashboards, and a prioritized automation backlog.",
      },
    ],
  },
};

export const INDUSTRY_ENRICHMENTS: Record<string, IndustryEnrichment> = {
  "hospitality-resorts": {
    meta_title: "Resort & Hotel Booking Software India | MAK Consultancy",
    meta_description:
      "Commission-free hotel booking portals, room inventory & WhatsApp guest automation for resorts—proven by MSlotus Resorts & Inn. Contact MAK.",
    faqs: [
      {
        question: "How can resorts reduce third-party OTA booking commissions?",
        answer: "By launching a mobile-first direct website with clear room categories, local SEO, and instant WhatsApp/booking enquiry flows like MAK StayFlow and MSlotus Resorts & Inn.",
      },
      {
        question: "Can MAK showcase conference halls, EV charging, and resort amenities?",
        answer: "Yes. We design dedicated sections for corporate halls, family suites, dining, and EV charging to capture high-value group bookings directly.",
      },
      {
        question: "Does the booking flow connect to WhatsApp for front-desk staff?",
        answer: "Yes. Guest enquiries trigger formatted email and WhatsApp notifications so your reservation desk responds within minutes.",
      },
    ],
  },
  "food-beverage": {
    meta_title: "Restaurant Website & Menu Software India | MAK Consultancy",
    meta_description:
      "Mobile-first restaurant web platforms, digital menus & group dining reservation flows—built for Pepper Cloude Restaurant by MAK Consultancy.",
    faqs: [
      {
        question: "What digital features help family and resort restaurants grow walk-ins?",
        answer: "Clear multi-cuisine menu showcases, meal-timing visibility, local hospitality SEO, and frictionless group or table enquiry buttons on mobile.",
      },
      {
        question: "Can MAK connect table enquiries to WhatsApp and resort operations?",
        answer: "Yes, just as we delivered for Pepper Cloude Restaurant, dining enquiries can route straight to hospitality staff via web and WhatsApp.",
      },
      {
        question: "Do you also build custom billing or cloud-kitchen inventory workflows?",
        answer: "Yes. Through MAK PulseOps ERP and custom engineering, we support multi-branch stock alerts, GST billing, and kitchen order integrations.",
      },
    ],
  },
  healthcare: {
    meta_title: "Healthcare Portals & Clinic Automation | MAK Consultancy",
    meta_description:
      "Security-first patient portals, appointment automation & encrypted clinical record workflows in India built by MAK Consultancy Services.",
    faqs: [
      {
        question: "How does MAK protect sensitive patient and clinic data?",
        answer: "We enforce role-based access control, 2FA, TLS encryption in transit, encrypted backups, and OWASP security hardening across every endpoint.",
      },
      {
        question: "Can patients book appointments or receive reminders on WhatsApp?",
        answer: "Yes. Our automation workflows integrate clinic scheduling with automated WhatsApp reminders and intake forms.",
      },
      {
        question: "Can you modernize legacy clinic spreadsheets or desktop software?",
        answer: "Yes, we migrate historical patient and billing records cleanly into secure PostgreSQL web portals.",
      },
    ],
  },
  "retail-ecommerce": {
    meta_title: "Retail & E-Commerce ERP Sync India | MAK Consultancy",
    meta_description:
      "Omnichannel retail storefronts, real-time stock synchronization & AI product support built by MAK Consultancy Services in Chennai.",
    faqs: [
      {
        question: "How do you prevent overselling across online storefronts and physical branches?",
        answer: "We synchronize POS, warehouse stock, and e-commerce inventory in real time using PostgreSQL transactions and Redis-backed webhook updates.",
      },
      {
        question: "Can AI chatbots answer order status and product questions automatically?",
        answer: "Yes. MAK AssistAI connects to your catalog and order APIs to answer customer questions on web and WhatsApp 24/7.",
      },
      {
        question: "Do you support Razorpay, UPI, and GST-compliant invoicing?",
        answer: "Yes, all commerce builds include payment gateway webhooks and automated GST invoice generation.",
      },
    ],
  },
  education: {
    meta_title: "Education LMS & Admissions Automation | MAK Consultancy",
    meta_description:
      "Scalable LMS portals, automated student admissions & exam-ready cloud infrastructure in India engineered by MAK Consultancy Services.",
    faqs: [
      {
        question: "Can MAK platforms handle sudden traffic spikes during exams or admissions?",
        answer: "Yes. Using containerized scaling, Redis caching, and PostgreSQL connection pooling, our cloud architectures absorb peak student concurrency.",
      },
      {
        question: "How can AI improve student admissions and parent enquiries?",
        answer: "Domain-trained WhatsApp and web assistants answer fee, syllabus, and deadline questions 24/7 while routing qualified applicants to counselors.",
      },
      {
        question: "Do you also collaborate with engineering colleges on workshops?",
        answer: "Yes. Through our Academic Partnership program, MAK conducts industry workshops and student capstone mentorship.",
      },
    ],
  },
  manufacturing: {
    meta_title: "Manufacturing ERP & Vision QC AI India | MAK Consultancy",
    meta_description:
      "Shop-floor ERP integration, computer-vision quality inspection & supply-chain dashboards engineered by MAK Consultancy Services.",
    faqs: [
      {
        question: "How does computer vision improve factory quality control?",
        answer: "Custom PyTorch vision models inspect surface defects, labels, and packaging consistently 24/7 while logging visual audit trails.",
      },
      {
        question: "Can you unify procurement, vendor schedules, and plant reporting?",
        answer: "Yes. We integrate shop-floor terminals and vendor updates into real-time ERP and inventory dashboards.",
      },
      {
        question: "Do you automate supplier invoice and delivery challan data entry?",
        answer: "Yes, our OCR and NLP pipelines extract structured line items from scanned PDFs directly into your ERP.",
      },
    ],
  },
  "real-estate": {
    meta_title: "Real Estate Portals & WhatsApp CRM | MAK Consultancy",
    meta_description:
      "High-converting property portals, instant WhatsApp buyer qualification & site-visit scheduling engineered by MAK Consultancy Services.",
    faqs: [
      {
        question: "How can developers respond to property buyer enquiries faster?",
        answer: "MAK AssistAI qualifies budget, location, and unit preferences instantaneously on WhatsApp and web chat before scheduling site visits.",
      },
      {
        question: "Are real estate listing portals built for mobile speed and local SEO?",
        answer: "Yes. Pre-rendered property pages, clean schema markup, and fast mobile galleries maximize organic search leads.",
      },
      {
        question: "Can leads sync straight into Zoho CRM or sales spreadsheets?",
        answer: "Yes, every captured buyer enquiry routes automatically into your sales CRM with source attribution.",
      },
    ],
  },
  logistics: {
    meta_title: "Logistics Dispatch & Fleet Software | MAK Consultancy",
    meta_description:
      "Real-time fleet tracking dashboards, driver mobile apps & automated POD billing workflows engineered by MAK Consultancy Services.",
    faqs: [
      {
        question: "Can drivers upload Proof of Delivery (POD) in low-network areas?",
        answer: "Yes. Our React Native/Flutter driver apps support offline photo and signature capture that syncs automatically when signal returns.",
      },
      {
        question: "How do you automate customer shipment alerts and billing?",
        answer: "Dispatch milestones trigger automated WhatsApp/SMS notifications and push POD records straight into billing workflows.",
      },
      {
        question: "Can you integrate GPS telemetry into a single operations control tower?",
        answer: "Yes, we unify GPS feeds, route status, and exception alerts into responsive web dispatch dashboards.",
      },
    ],
  },
};
