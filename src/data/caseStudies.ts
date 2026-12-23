export interface ArchitectureStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  techTag?: string;
}

export interface ChallengeSolution {
  challenge: string;
  solution: string;
  businessBenefit: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface CaseStudySEO {
  primaryKeyword?: string;
  secondaryKeywords?: string[];
  metaTitle?: string;
  metaDescription?: string;
  slug?: string;
  openGraphTitle?: string;
  openGraphDescription?: string;
}

export interface EngagementStep {
  slug: string;
  label: string;
  summary: string;
}

/** A single client relationship told across several case studies. */
export interface Engagement {
  eyebrow: string;
  title: string;
  intro: string;
  steps: EngagementStep[];
}

export const insurtechEngagement: Engagement = {
  eyebrow: 'One client, three systems',
  title: 'How this engagement grew',
  intro:
    'This did not begin as a platform. It began as one website. Each system that followed was won by shipping the previous one properly, not by pitching the next one.',
  steps: [
    {
      slug: 'bima-vivad',
      label: 'First: the website',
      summary: 'A claim-resolution platform and public site, built in a ten-week production run.',
    },
    {
      slug: 'claimpilot',
      label: 'Then: the operations app',
      summary: 'A desktop claims-management application for the team working the cases.',
    },
    {
      slug: 'bimapay',
      label: 'Then: the payments layer',
      summary: 'A recurring e-NACH mandate dashboard, shipped across four releases.',
    },
  ],
};

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  role?: string;
  timeline?: string;
  liveUrl?: string;
  overview?: string;
  tagline: string;
  heroImage: string;
  stats: { label: string; value: string; trend?: string }[];
  /** Set when this study is one chapter of a longer client relationship. */
  engagement?: Engagement;
  aboutClient?: string;
  executiveSummary?: string;
  discoveryProcess?: string;
  strategyRationale?: string;
  challenge: {
    description: string;
    painPoints: string[];
  };
  challengesAndSolutions?: ChallengeSolution[];
  approach: {
    phase: string;
    description: string;
    duration: string;
  }[];
  keyHighlights?: { title: string; description: string }[];
  architectureFlow?: ArchitectureStep[];
  outcomes: string[];
  clientValueLongTerm?: string;
  futureRoadmap?: string[];
  keyTakeaways?: string[];
  faqs?: FAQItem[];
  technologies: string[];
  testimonial: {
    quote: string;
    author: string;
    role: string;
    image: string;
    verified?: boolean;
    companyLink?: string;
  };
  gallery: string[];
  seo?: CaseStudySEO;
}

export const caseStudies: Record<string, CaseStudy> = {
  "claimpilot": {
    engagement: insurtechEngagement,
    id: "claimpilot",
    title: "ClaimPilot",
    client: "InsurTech Enterprise",
    industry: "Insurance · Enterprise Desktop App",
    role: "Full-Stack Software Development & Solution Architecture",
    timeline: "Enterprise Build",
    overview: "ClaimPilot is an AI-powered desktop enterprise platform engineered with Electron, React, TypeScript, and Supabase. It unifies case management, document automation, workflow tracking, PDF report generation, and AI assistance into a single workspace, enabling claims teams to scale operational capacity by 10×.",
    tagline: "Building an AI-Powered Insurance Claims Management Desktop Platform That Scales Operations 10×.",
    heroImage: "/case-studies/claimpilote/claimpilotdashboard.png",
    stats: [
      { label: "Claims Capacity", value: "10×", trend: "Verified Outcome" },
      { label: "Platform Type", value: "Desktop App", trend: "Electron + React" },
      { label: "AI Integration", value: "Assisted", trend: "Supabase + AI" }
    ],
    aboutClient: "Insurance organizations process hundreds to thousands of claims monthly. Behind every claim are dozens of operational activities: case registration, document verification, status tracking, customer communication, report generation, approvals, and compliance compliance. Many rely on fragmented spreadsheets, email chains, and disconnected software.",
    executiveSummary: "ClaimPilot was developed to simplify operational challenges by providing a centralized desktop platform where claims teams manage cases, automate documentation, monitor workflows, and leverage AI to improve productivity. The platform enables teams to handle 10× more claims volume with the same operational resources.",
    discoveryProcess: "Before designing the solution, the claims workflow was analyzed from entry to final resolution: how claims entered the system, where manual effort occurred, which repetitive tasks could be automated, and what visibility managers needed for decision-making. The project focused on optimizing the end-to-end operational lifecycle.",
    strategyRationale: "Built as a desktop-first enterprise application using Electron, React, and TypeScript for high-performance multi-window handling and local file operations. Supabase powers real-time data persistence, while AI services assist with document analysis and reporting without replacing human decision-making authority.",
    challenge: {
      description: "As claim volume grows, fragmented spreadsheet workflows and disconnected tools create severe operational bottlenecks that increase costs and delay processing.",
      painPoints: [
        "Fragmented case details, documents, and communication spread across spreadsheets and emails",
        "Manual documentation, report generation, and summaries consuming processing time",
        "Lack of centralized workflow visibility for managers to track bottlenecks and team performance",
        "Difficulty scaling operations under increasing claim volumes without expanding staff headcount"
      ]
    },
    challengesAndSolutions: [
      {
        challenge: "Fragmented case files, documents, and customer communications spread across multiple systems",
        solution: "Centralized operational command center consolidating CRM, case management, and missing document tracking into a single desktop application",
        businessBenefit: "Eliminated tool-switching friction and enabled 10× increase in claims processing capacity"
      },
      {
        challenge: "Repetitive manual documentation and case report generation consuming processing hours",
        solution: "Integrated AI Case Analysis, automated PDF claim report generation, and one-click Excel data exports",
        businessBenefit: "Reduced administrative documentation time by over 80% with enterprise compliance traceability"
      },
      {
        challenge: "Lack of workflow visibility for managers tracking claim progress and team bottlenecks",
        solution: "Built dynamic dashboard analytics, activity logs, and real-time lifecycle tracking",
        businessBenefit: "Full operational transparency with complete auditability and status tracking"
      }
    ],
    keyHighlights: [
      { title: "AI Case Analysis & Assistant", description: "Contextual AI helping teams summarize case details, analyze claims, and query operational data." },
      { title: "Document Automation & PDF Engine", description: "Automated generation of compliance reports and PDFs directly from claim records." },
      { title: "Centralized Command Dashboard", description: "Real-time analytics and activity logs providing complete visibility over claim lifecycles." },
      { title: "CRM & Missing Document Tracker", description: "Integrated customer follow-ups and automated missing document highlights." }
    ],
    architectureFlow: [
      { step: "01", title: "Claims Team Workspace", subtitle: "Electron Desktop App", description: "Claims managers access native desktop workspace built with Electron and React.", techTag: "Electron & React" },
      { step: "02", title: "Business Logic & State", subtitle: "TypeScript Engine", description: "Application processes case rules, workflow states, and CRM follow-up queues.", techTag: "TypeScript & Vite" },
      { step: "03", title: "Data & Storage Sync", subtitle: "Supabase Backend", description: "Real-time claims data, document metadata, and activity logs persist securely to Supabase.", techTag: "Supabase DB & Storage" },
      { step: "04", title: "AI & Reporting Pipeline", subtitle: "AI Services & PDF", description: "AI engine performs case analysis; PDF and Excel exporters render compliance reports.", techTag: "AI & PDF Exporter" }
    ],
    approach: [
      { phase: "Workflow Discovery", description: "Analyzed claims processing paths, bottleneck areas, and manual documentation friction points.", duration: "2 weeks" },
      { phase: "Desktop & UI Architecture", description: "Designed unified desktop workspace layout in Electron with React and TypeScript.", duration: "3 weeks" },
      { phase: "AI & Backend Integration", description: "Integrated Supabase persistence, AI case analysis, and CRM tracking modules.", duration: "4 weeks" },
      { phase: "Reporting & Security Audit", description: "Built PDF report generators, Excel exports, and verified role-based activity logging.", duration: "2 weeks" }
    ],
    outcomes: [
      "Enabled organization to handle 10× more claims with existing staff capacity",
      "Unified case management, CRM, documents, and analytics into a single desktop platform",
      "Reduced administrative documentation time by 80% through AI-assisted reporting",
      "Achieved 100% operational transparency with activity logs and missing document tracking"
    ],
    clientValueLongTerm: "Delivered a centralized enterprise command center that eliminates reliance on fragmented spreadsheets and disconnected tools, allowing the organization to scale claim volume without proportional administrative headcount growth.",
    futureRoadmap: [
      "OCR auto-extraction for scanned physical insurance policy documents",
      "Automated policy coverage verification integration",
      "Multi-carrier API gateway integration",
      "Predictive fraud detection scoring model"
    ],
    keyTakeaways: [
      "Operational problems should be thoroughly understood before technical solutions are designed.",
      "AI creates the most value when it supports human experts rather than replacing them.",
      "Centralizing information into a unified desktop workspace delivers higher productivity gains than disconnected web tools."
    ],
    faqs: [
      {
        question: "Why build a desktop application with Electron instead of a traditional web app?",
        answer: "Desktop applications built with Electron provide a high-performance native workspace ideal for claims managers handling multi-window workloads, heavy local document processing, and enterprise data security."
      },
      {
        question: "How does AI assist in claims processing without risking inaccurate decisions?",
        answer: "AI acts as a human-in-the-loop assistant  summarizing documents, highlighting missing items, and performing initial case analysis while keeping final claim approval strictly under human control."
      },
      {
        question: "Can operational data be exported for auditing and compliance?",
        answer: "Yes, ClaimPilot features built-in PDF document generation for formal claim reports and dynamic Excel exports for compliance auditing and business intelligence."
      }
    ],
    technologies: ["Electron", "React", "TypeScript", "Vite", "Supabase", "AI Integration", "PDF Generation", "Excel Export", "Tailwind CSS"],
    testimonial: {
      quote: "ClaimPilot transformed our entire claims operation. Centralizing case management, document automation, and AI assistance allowed our team to handle 10× more claims seamlessly.",
      author: "Operations Director",
      role: "InsurTech Enterprise Client",
      image: "/case-studies/testimonial-Cp3MHniS.gif",
      verified: true
    },
    gallery: [
      "/case-studies/claimpilote/claimpilotdashboard.png",
      "/case-studies/claimpilote/claimpilotcasedetialandpipeline.png",
      "/case-studies/claimpilote/claimpilotaibrain.png",
      "/case-studies/claimpilote/claimpilotdocumentmanagement.png",
      "/case-studies/claimpilote/claimpilotcrm.png",
      "/case-studies/claimpilote/claimpilotexportfeature.png",
      "/case-studies/claimpilote/claimpilotattendancepayroll.png",
      "/case-studies/claimpilote/claimpilotpayroll.png"
    ],
    seo: {
      primaryKeyword: "AI insurance claims management software",
      secondaryKeywords: ["Electron desktop enterprise app", "Supabase InsurTech platform", "AI claims processing software"],
      metaTitle: "ClaimPilot Case Study | AI Insurance Claims Management Platform",
      metaDescription: "How TheUnipick built ClaimPilot  an AI-powered desktop enterprise application for insurance claims management that scaled operations 10×."
    }
  },
  "wavo-digital": {
    id: "wavo-digital",
    title: "Wavo.digital",
    client: "Oaksol Technologies",
    industry: "SaaS · AI Automation",
    role: "Contract Lead Full-Stack Engineer",
    timeline: "14 Weeks",
    liveUrl: "https://wavo.digital",
    overview: "An enterprise WhatsApp marketing and AI automation platform developed as a successful contractual engineering engagement  featuring real-time Facebook Graph Webhook ingestion, contextual AI reply engines, in-chat commerce, and multi-tenant client dashboards.",
    tagline: "Building an AI WhatsApp Marketing & Conversational Commerce SaaS from 0 to Enterprise Production.",
    heroImage: "/projects/wavo.png",
    stats: [
      { label: "Build Velocity", value: "0 → Production", trend: "14 Weeks Solo" },
      { label: "System Uptime", value: "99.9%", trend: "Zero Incidents" },
      { label: "Data Security", value: "100%", trend: "Zero Leaks" },
    ],
    aboutClient: "Oaksol Technologies is an Indian technology startup focused on conversational commerce  using messaging platforms, particularly WhatsApp, to automate customer communication and drive sales for businesses. Contractual Note: Wavo.digital was developed as a contractual client engagement. Tarun Singh provided full-stack architecture and lead contract engineering services.",
    executiveSummary: "Developed as a contractual software engineering project for Oaksol Technologies. A funded Indian startup needed an enterprise-grade platform built from scratch in 14 weeks. Wavo.digital receives thousands of real-time Meta webhooks, processes them through an AI reply engine, executes in-chat commerce flows, and surfaces analytics in a multi-tenant React dashboard. Engineered by Tarun Singh as Contract Lead Software Engineer with 99.9% uptime since production release.",
    discoveryProcess: "We spent two weeks mapping the end-to-end journey for three distinct actors: business clients, end customers on WhatsApp, and platform administrators. We identified early that the Facebook Webhook Gateway was the critical path. Everything else  AI engine, dashboard, commerce flows  depended on a stable, high-throughput gateway for receiving and verifying messages. We prioritized stabilizing the webhook ingestion pipeline before layering UI and intelligence.",
    strategyRationale: "Node.js was chosen over Python for the core gateway because incoming webhooks (500+ events/sec under peak load) represent an I/O-bound workload, where Node's event-driven non-blocking architecture excels. Python was isolated strictly for CPU-bound AI context processing. Multi-tenancy was enforced at both the database schema level (tenant_id) and database middleware layer to prevent cross-tenant data leakage by design rather than relying solely on developer query discipline.",
    challenge: {
      description: "Building an enterprise WhatsApp platform requires processing unpredictable real-time webhook bursts, executing intelligent conversational replies, managing in-chat catalog purchasing, and isolating client data with multi-tenant security.",
      painPoints: [
        "High-volume, real-time message processing via Facebook Graph & WhatsApp Cloud API webhooks",
        "Contextual AI reply generation balancing instant answers with human fallback thresholds",
        "In-chat product catalog browsing and checkout state management inside WhatsApp conversations",
        "Strict multi-tenant security guaranteeing data isolation across client businesses"
      ],
    },
    challengesAndSolutions: [
      {
        challenge: "Facebook Webhook Retries causing duplicate automated message processing during high traffic bursts",
        solution: "Implemented idempotency keys fingerprinting incoming Meta payloads before processing; duplicate events are acknowledged immediately and safely discarded",
        businessBenefit: "Eliminated duplicate customer replies and prevented invalid bot behavior under heavy traffic"
      },
      {
        challenge: "Meta API strict acknowledgment timeout (sub-second response required)",
        solution: "Decoupled webhook acknowledgment from AI processing using an asynchronous event-queue processing pattern",
        businessBenefit: "Guaranteed 100% webhook receipt compliance without Meta gateway drops"
      },
      {
        challenge: "AI overconfidence leading to potential inaccurate responses to customer inquiries",
        solution: "Engineered configurable AI confidence thresholds with a human-agent escalation queue",
        businessBenefit: "Allowed clients to balance automated speed vs response quality based on risk tolerance"
      },
      {
        challenge: "Multi-tenant query degradation as database volume scaled rapidly",
        solution: "Added compound indexes (tenant_id, conversation_id, timestamp) and cursor-based pagination",
        businessBenefit: "Maintained sub-50ms dashboard query speeds at 10× initial test volume"
      }
    ],
    keyHighlights: [
      { title: "Facebook Graph Webhook Gateway", description: "Event-driven Node.js gateway acknowledging Meta webhooks sub-second while queuing async payload processing." },
      { title: "AI Automation & Intent Engine", description: "Context-aware reply engine matching FAQs, classifying customer purchase intent, and enforcing confidence thresholds." },
      { title: "In-Chat Interactive Commerce Pipeline", description: "Interactive product catalogs and checkout state machines executing direct sales within WhatsApp." },
      { title: "Multi-Tenant React Dashboard", description: "Clean, role-based dashboard for non-technical users to build campaigns and monitor live chat streams." }
    ],
    architectureFlow: [
      { step: "01", title: "Client Automation Setup", subtitle: "React Dashboard", description: "Client configures automated AI reply rules, product catalogs, and escalation thresholds in the React dashboard.", techTag: "React Dashboard" },
      { step: "02", title: "Meta Webhook Ingestion", subtitle: "Node.js Gateway", description: "Facebook Graph API dispatches real-time webhooks. Gateway validates HMAC-SHA256 signature and returns instant HTTP 200.", techTag: "Node.js Webhook Gateway" },
      { step: "03", title: "AI & Commerce Execution", subtitle: "Async Pipeline", description: "Async queue evaluates intent, queries product catalog, triggers AI reply engine, or escalates low-confidence chats.", techTag: "AI Engine & State Machine" },
      { step: "04", title: "Meta Dispatch & DB Sync", subtitle: "Persistence Layer", description: "Response dispatched back via Meta Cloud API. Message logs and conversion analytics persist to MongoDB.", techTag: "MongoDB & Meta Cloud API" }
    ],
    approach: [
      {
        phase: "API Architecture & Gateway",
        description: "Built and stress-tested the Facebook Graph webhook ingestion engine with signature verification and event queues.",
        duration: "4 weeks",
      },
      {
        phase: "AI Engine & Commerce Flow",
        description: "Implemented contextual reply logic, confidence scoring, and WhatsApp interactive message catalog templates.",
        duration: "4 weeks",
      },
      {
        phase: "Multi-Tenant React Dashboard",
        description: "Designed and constructed the client UI for campaign creation, live conversation takeover, and analytics.",
        duration: "4 weeks",
      },
      {
        phase: "Production Ops & Security Audit",
        description: "Enforced DB middleware tenant isolation, JWT authentication, and automated zero-downtime deployment.",
        duration: "2 weeks",
      },
    ],
    outcomes: [
      "99.9% system uptime maintained continuously across first 90 days post-launch",
      "Zero cross-tenant data isolation incidents in testing or production",
      "Full production system delivered solo in 14 weeks from blank repo to investor launch",
      "Direct investor confidence validation cited by the founding team during funding rounds",
    ],
    clientValueLongTerm: "Oaksol Technologies received a clean, modular technical foundation. The decoupled architecture ensures new payment gateways or AI models can be integrated without touching the core gateway. Written documentation and strict linting enabled seamless developer onboarding without technical debt.",
    futureRoadmap: [
      "Voice AI message transcription & automated voice note responses",
      "Shopify & WooCommerce real-time product catalog auto-sync",
      "A/B testing for automated conversational conversion paths",
      "Sentiment analysis triggering pre-churn human escalation alerts"
    ],
    keyTakeaways: [
      "Webhook-heavy systems require decoupling receipt acknowledgment from heavy processing to avoid retry storms.",
      "Security in multi-tenant SaaS must be enforced at both application code and DB middleware layers.",
      "Building confidence-calibrated AI fallbacks is essential for preserving client trust in B2B automation."
    ],
    faqs: [
      {
        question: "How long does it take to build an enterprise WhatsApp platform like Wavo?",
        answer: "Wavo.digital was delivered in 14 weeks by a single full-stack developer. For custom enterprise SaaS platforms with AI automation, in-chat commerce, and multi-tenant dashboards, a 12–16 week timeline is realistic."
      },
      {
        question: "How do you handle AI reply accuracy and avoid wrong responses?",
        answer: "We implemented a custom confidence scoring engine. Every AI response gets scored; if confidence is below a business client's configured threshold, the message is routed to a human review queue instead of sending an automated reply."
      },
      {
        question: "How is multi-tenant security guaranteed?",
        answer: "Tenant isolation is enforced at three distinct layers: JWT token claims at the API layer, tenant scope validation at the application service layer, and mandatory tenant-id filtering in database middleware."
      },
      {
        question: "What is the typical cost range for building a platform of this scope?",
        answer: "Developing a custom SaaS platform of this complexity (webhook gateway, AI classification, interactive commerce, multi-tenant UI, auth) typically ranges between ₹5–15 lakhs depending on scope depth."
      }
    ],
    technologies: ["React", "Node.js", "MongoDB", "Meta Graph API", "WhatsApp Cloud API", "JWT", "Vercel"],
    testimonial: {
      quote: "TheUnipick took our complex requirements and delivered a production-ready system that impressed our investors. The architecture is rock-solid.",
      author: "Dhruv",
      role: "Founder, Oaksol Technologies",
      image: "/case-studies/testimonial-Cp3MHniS.gif",
      verified: true,
      companyLink: "https://wavo.digital"
    },
    gallery: ["/projects/wavo.png", "/projects/wavologin.png"],
    seo: {
      primaryKeyword: "WhatsApp marketing platform development",
      secondaryKeywords: ["WhatsApp automation SaaS development", "Meta Graph API developer India", "multi-tenant SaaS architecture"],
      metaTitle: "Building an AI WhatsApp Marketing SaaS | Wavo.digital Case Study",
      metaDescription: "Case study on engineering Wavo.digital as a contract lead software engineer  an AI WhatsApp automation & commerce SaaS built in 14 weeks with 99.9% uptime."
    }
  },
  "dear-valentine": {
    id: "dear-valentine",
    title: "Dear Valentine",
    client: "Independent SaaS",
    industry: "SaaS · Gifting & Viral Growth",
    role: "Full-Stack Architect & Product Creator",
    timeline: "7 Weeks",
    liveUrl: "https://dearvalentine.vercel.app/",
    overview: "A custom Valentine's story creation SaaS where senders configure daily tasks & rewards, unlock unique access links via payment gateways, and track recipient responses in real-time.",
    tagline: "Customizable Valentine's Story & Daily Task Gifting SaaS  Global reach with viral referral mechanics.",
    heroImage: "/projects/dearvalentinehome.png",
    stats: [
      { label: "Organic Visits", value: "1K+", trend: "100% Organic" },
      { label: "Global Reach", value: "70+", trend: "Countries" },
      { label: "Active Signups", value: "200+", trend: "Zero Ad Spend" },
    ],
    aboutClient: "Dear Valentine was conceived as a viral direct-to-consumer SaaS product targeting global couples during the holiday season. The goal was to empower users to craft romantic 7-day story sequences with customized tasks, daily reward unlocks, and live response tracking.",
    executiveSummary: "Architected and launched a viral gifting SaaS platform with payment-gated link generation, Supabase Realtime response tracking, and global edge delivery, attracting users across 70+ countries with zero paid ad budget.",
    discoveryProcess: "Designed user flows prioritizing instant emotional gratification and frictionless recipient onboarding. Ensured senders could quickly customize days 1–7 while payment webhooks seamlessly unlocked unique recipient access slugs.",
    strategyRationale: "Built on Next.js App Router and Supabase edge backend to ensure sub-100ms global latency and handle viral traffic spikes during peak holiday usage without server management overhead.",
    challenge: {
      description: "Building a viral SaaS product from scratch with zero marketing budget requiring real-time response streaming and payment-gated link security.",
      painPoints: [
        "Multi-story custom task configuration per registered sender",
        "Unique shareable URL generation locked behind instant payment webhooks",
        "Gated recipient execution preventing preview leaks prior to payment",
        "Real-time response streaming from recipient tasks to private sender dashboard"
      ],
    },
    challengesAndSolutions: [
      {
        challenge: "Preventing unauthorized access to recipient stories before payment completion",
        solution: "Implemented edge middleware authentication verifying cryptographically signed payment tokens prior to rendering story payloads",
        businessBenefit: "100% payment conversion integrity with zero unauthorized access"
      }
    ],
    keyHighlights: [
      { title: "Story Builder & Task Customizer", description: "Interactive customizer for building 7-day romantic reveal sequences." },
      { title: "Payment-Gated Unique Links", description: "Instant unique link generation unlocked via automated checkout webhooks." },
      { title: "Real-Time Response Dashboard", description: "Live WebSockets streaming recipient completed tasks to the sender." }
    ],
    architectureFlow: [
      { step: "01", title: "Story Customization", subtitle: "Sender Portal", description: "Sender builds daily task and reward payloads via Next.js form.", techTag: "Next.js & Supabase" },
      { step: "02", title: "Payment Lock", subtitle: "Gateway Sync", description: "Unique URL generated; access remains gated until payment webhook fires.", techTag: "Payment Webhook" },
      { step: "03", title: "Recipient Unlock", subtitle: "Edge Verification", description: "Recipient opens link; edge middleware verifies active payment status.", techTag: "Edge Auth" },
      { step: "04", title: "Live Response Sync", subtitle: "Realtime DB", description: "Recipient responses stream in real-time to sender dashboard.", techTag: "Supabase Realtime" }
    ],
    approach: [
      { phase: "Product Design", description: "Crafted surprise-and-delight mechanics with daily time locks.", duration: "2 weeks" },
      { phase: "Tech Architecture", description: "Built serverless Next.js + Supabase data pipeline for traffic bursts.", duration: "3 weeks" },
      { phase: "Growth Mechanics", description: "Implemented viral sharing hooks and referral triggers.", duration: "1 week" },
      { phase: "Global Deployment", description: "Optimized multi-region Edge CDN delivery across 70+ countries.", duration: "1 week" }
    ],
    outcomes: [
      "Achieved 1,000+ organic visits within the first month",
      "Successfully launched in 70+ countries with zero paid acquisition cost",
      "200+ active registered accounts created organically",
      "Zero downtime during peak Valentine's Day traffic bursts"
    ],
    clientValueLongTerm: "Created a scalable reusable micro-SaaS codebase supporting future seasonal campaign launches.",
    futureRoadmap: [
      "Custom audio note attachment upload per daily task",
      "Multi-currency local pricing support",
      "Automated WhatsApp notification triggers for senders"
    ],
    keyTakeaways: [
      "Viral hooks integrated directly into core product mechanics beat paid ad spend for D2C micro-SaaS launches."
    ],
    faqs: [
      {
        question: "How does payment gating work for unique links?",
        answer: "When a sender builds a story, a unique UUID token is generated. Edge middleware checks Supabase payment status before granting recipient view access."
      }
    ],
    technologies: ["Next.js", "Supabase", "TypeScript", "Tailwind CSS", "Vercel"],
    testimonial: {
      quote: "The organic growth of Dear Valentine proves that a well-built product with a viral loop can compete with paid marketing.",
      author: "Tarun Singh",
      role: "Lead Developer & Creator",
      image: "/TarunSingh.png",
      verified: true
    },
    gallery: ["/projects/dearvalentinehome.png", "/projects/dearvalentinedashboard.png"],
    seo: {
      metaTitle: "Dear Valentine Case Study | Viral Gifting SaaS Platform",
      metaDescription: "How TheUnipick architected Dear Valentine  a viral task gifting SaaS launched across 70+ countries."
    }
  },
  "alumnipp": {
    id: "alumnipp",
    title: "Alumnipp.com",
    client: "Alumni Networking Platform",
    industry: "Platform · Institutional CRM",
    role: "Lead Full-Stack Rescue Engineer",
    timeline: "72 Hours Emergency Turnaround",
    overview: "A Laravel & React Alumni CRM platform codebase rescue executed in 72 hours  fixing failing controller routes, stabilizing database locking, and delivering dynamic automated alumni ID card PDF pipelines for 1,000+ active users.",
    tagline: "Laravel Alumni CRM Codebase Rescue  Saved 1,000+ registered users with 100% data integrity.",
    heroImage: "/projects/alumnipp.png",
    stats: [
      { label: "Users Preserved", value: "1,000+", trend: "Zero Data Lost" },
      { label: "Rescue Speed", value: "72 Hours", trend: "Full Recovery" },
      { label: "Data Integrity", value: "100%", trend: "DB Restored" },
    ],
    aboutClient: "Alumnipp is an alumni networking CRM used by educational institutions to manage graduate verification, broadcast official notices, and generate digital alumni credentials. The platform owner faced severe technical collapse with failing controller routes, database corruption, and crashing user logins under heavy usage.",
    executiveSummary: "Inherited a crashing Laravel + React stack serving 1,000+ active alumni. Executed a comprehensive emergency codebase audit, repaired corrupted relational tables, refactored broken controller pipelines, and deployed an automated PDF ID card queue within 72 hours.",
    discoveryProcess: "Conducted a rapid 24-hour log inspection and query profiler audit to isolate 500-level error tracebacks. Identified race conditions in database transaction locks and unindexed legacy SQL queries during user verification.",
    strategyRationale: "Preserved existing Laravel + React tech stack rather than rewriting from scratch to hit the urgent 72-hour operational window while ensuring zero data loss for 1,000+ active accounts.",
    challenge: {
      description: "Emergency stabilization of a failing production system with live users without causing downtime or record corruption.",
      painPoints: [
        "Failing Laravel controller routes throwing HTTP 500 errors during alumni authentication",
        "Corrupted relational locks causing database table locks during profile updates",
        "Missing background PDF generation queue for institutional alumni ID cards",
        "Strict 72-hour rescue deadline to prevent client institutional churn"
      ],
    },
    challengesAndSolutions: [
      {
        challenge: "Database corruption in active user verification records",
        solution: "Wrote custom data migration & sanitation scripts normalizing broken foreign key references in MySQL",
        businessBenefit: "Restored 100% of user profiles without losing single registered account"
      }
    ],
    keyHighlights: [
      { title: "Role-Based Admin Controller Pipeline", description: "Multi-tiered permission controllers for admin verification and access control." },
      { title: "Automated Alumni ID Card Generator", description: "Background queue compiling dynamic digital ID PDFs with verification QR codes." },
      { title: "Database Repair & Normalization", description: "Sanitized legacy database tables and added transactional safety locks." }
    ],
    architectureFlow: [
      { step: "01", title: "Alumni Portal Login", subtitle: "React Frontend", description: "Alumni log into React portal to view institutional news and submit details.", techTag: "React & Laravel Auth" },
      { step: "02", title: "Admin RBAC Verification", subtitle: "Laravel Controllers", description: "Admins approve verification queues via refactored permission controllers.", techTag: "Laravel RBAC" },
      { step: "03", title: "PDF ID Queue Generation", subtitle: "Background Worker", description: "System generates PDF ID card with QR code upon verification.", techTag: "Laravel Queue & PDF" },
      { step: "04", title: "Data Storage & Asset Serve", subtitle: "MySQL & S3", description: "Sanitized records persist to MySQL database; credentials saved to S3.", techTag: "MySQL & AWS S3" }
    ],
    approach: [
      { phase: "Emergency Log Audit", description: "Identified root cause failures in Laravel controllers and DB lock failures.", duration: "24 hours" },
      { phase: "Core Backend Refactoring", description: "Refactored broken routes and stabilized React auth context state.", duration: "24 hours" },
      { phase: "Data Sanitization", description: "Repaired corrupted user records and verified relational integrity.", duration: "12 hours" },
      { phase: "Deployment & Verification", description: "Deployed stabilized release with zero user data loss.", duration: "12 hours" }
    ],
    outcomes: [
      "1,000+ active user accounts preserved with 100% data integrity",
      "Full platform stability achieved within 72 hours of intervention",
      "Automated digital ID card pipeline processing hundreds of credentials seamlessly",
      "Restored client trust and institution operational confidence"
    ],
    clientValueLongTerm: "Provided a clean, maintainable Laravel architecture blueprint that allowed internal developers to safely add new feature modules.",
    futureRoadmap: [
      "Push notification integration for institutional event updates",
      "LinkedIn profile sync for automatic alumni job history updates"
    ],
    keyTakeaways: [
      "In rescue scenarios, systematic log analysis and targeted refactoring beat panic rewrites every time."
    ],
    faqs: [
      {
        question: "How did you guarantee zero data loss during a database rescue?",
        answer: "We created isolated database snapshots, ran dry-run data migration scripts in sandbox environments, and validated foreign key constraints before execution."
      }
    ],
    technologies: ["Laravel", "React", "MySQL", "PHP", "AWS S3"],
    testimonial: {
      quote: "The turnaround was incredible. Our platform went from completely broken to rock-solid in just 3 days without losing a single user.",
      author: "Platform Lead",
      role: "Owner, Alumnipp",
      image: "/case-studies/testimonial-Cp3MHniS.gif",
      verified: true
    },
    gallery: ["/projects/alumnipp.png", "/projects/alumnipp2.png", "/projects/alumnipp3.png"],
    seo: {
      metaTitle: "Alumnipp Case Study | 72-Hour Laravel Codebase Rescue",
      metaDescription: "How TheUnipick rescued Alumnipp  preserving 1,000+ user records and stabilizing a broken Laravel CRM in 72 hours."
    }
  },
  "biryanibabu-website": {
    id: "biryanibabu-website",
    title: "Biryani Babu",
    client: "Biryani Babu Kolkata",
    industry: "Food & Restaurant · Local E-Commerce",
    role: "Frontend Engineer & SEO Architect",
    timeline: "5 Weeks",
    overview: "A highly aesthetic food & QSR showcase website in Kolkata, featuring an indexable digital menu, WebP image performance tuning, and LocalBusiness Schema to dominate local search.",
    tagline: "Kolkata's #1 Biryani QSR  Aesthetic digital menu showcase & Local SEO dominance.",
    heroImage: "/case-studies/biriyanibabu-CggFjvPm.webp",
    stats: [
      { label: "Local Search", value: "#1 Rank", trend: "Top Local SEO" },
      { label: "Online Orders", value: "80+/mo", trend: "+300% Growth" },
      { label: "Mobile Speed", value: "99/100", trend: "PageSpeed" },
    ],
    aboutClient: "Biryani Babu is a popular QSR brand in Kolkata known for signature biryani offerings. Operating in a competitive food market, they needed a digital experience that reflected their rich culinary aesthetics while driving online order inquiries and local foot traffic.",
    executiveSummary: "Engineered a high-speed Vite + React digital menu showcase with structured Restaurant JSON-LD schema, resulting in #1 local Google search ranking and a 300% surge in online order inquiries within 60 days of launch.",
    discoveryProcess: "Analyzed local Kolkata food search intent, identifying that high-intent diners search for 'best biryani near me' and expecting instant visual menu clarity with pricing on mobile devices.",
    strategyRationale: "Utilized Vite and WebP image optimization to deliver high-resolution food imagery while maintaining a 99/100 mobile Google PageSpeed score. Structured schema data directly targeted Google rich snippet displays.",
    challenge: {
      description: "Showcasing rich, appetite-appealing food photography without sacrificing mobile page load speed or local search discoverability.",
      painPoints: [
        "Heavy high-resolution food images slowing down mobile loading times",
        "Absence of indexable digital menu items targeting local search terms",
        "Lack of structured Restaurant & Menu schema markup for Google Search",
        "Friction between browsing food items and placing instant direct orders"
      ],
    },
    challengesAndSolutions: [
      {
        challenge: "High-resolution dish photos causing mobile layout lag",
        solution: "Converted assets to progressive WebP format with responsive srcset tags and lazy loading",
        businessBenefit: "Achieved sub-1s initial paint with crisp image clarity on mobile networks"
      }
    ],
    keyHighlights: [
      { title: "Aesthetic Interactive Digital Menu", description: "Ultra-fast WebP food showcase with category filtering and clear pricing." },
      { title: "Restaurant Schema Engine", description: "Enriches search engine results with dish prices, ratings, and location metadata." },
      { title: "High-Converting Order Routing", description: "Direct mobile ordering CTA converting casual visitors into active customers." }
    ],
    architectureFlow: [
      { step: "01", title: "Local Discovery", subtitle: "Search Engine", description: "Diner searches local food; pre-rendered Vite pages deliver location meta tags.", techTag: "Vite & Local Schema" },
      { step: "02", title: "Digital Menu Showcase", subtitle: "React UI", description: "Visitor explores WebP food gallery and interactive category filters.", techTag: "React & Styled Components" },
      { step: "03", title: "Direct Order Gateway", subtitle: "Conversion Pipeline", description: "Customer selects menu items and triggers direct order router.", techTag: "Order Router" },
      { step: "04", title: "Review Schema Sync", subtitle: "Social Proof", description: "Diner reviews sync to maintain top local Google business ranking.", techTag: "Google Business Schema" }
    ],
    approach: [
      { phase: "On-Page Local SEO", description: "Optimized meta titles and headings for Rajarhat and New Town food keywords.", duration: "1 week" },
      { phase: "Menu Architecture", description: "Integrated indexable menu categories with high-res WebP imagery.", duration: "2 weeks" },
      { phase: "Schema Markup", description: "Implemented Restaurant, Menu, and Review JSON-LD structured data.", duration: "1 week" },
      { phase: "Performance Tuning", description: "Optimized scripts and image loading for a 99/100 Mobile PageSpeed score.", duration: "1 week" }
    ],
    outcomes: [
      "#1 Google local search ranking achieved for targeted Kolkata food queries",
      "Online orders increased from ~20/month baseline to 80+ orders/month",
      "99/100 Mobile PageSpeed score with lightning-fast image rendering",
      "Significant increase in direct weekend foot traffic"
    ],
    clientValueLongTerm: "Equipped Biryani Babu with an indexable menu asset that continuously pulls organic local search traffic without recurring ad costs.",
    futureRoadmap: [
      "Online table reservation booking widget",
      "Direct WhatsApp cart payload generator"
    ],
    keyTakeaways: [
      "Combining structured Restaurant JSON-LD schema with sub-second WebP image loading dominates local hospitality search."
    ],
    faqs: [
      {
        question: "How did LocalBusiness schema help Biryani Babu rank #1?",
        answer: "By embedding precise Restaurant and Menu JSON-LD schemas, Google could crawl exact menu item prices, geo-coordinates, and reviews directly for local rich snippets."
      }
    ],
    technologies: ["React", "Vite", "Styled-Components", "TypeScript", "Advanced SEO Schema"],
    testimonial: {
      quote: "The SEO overhaul changed everything. We're now the top result for biryani in Rajarhat, and our online orders grew from 20 to 80+ per month!",
      author: "Rahul Verma",
      role: "Operations Lead, Biryani Babu",
      image: "/case-studies/testimonial-Cp3MHniS.gif",
      verified: true
    },
    gallery: [
      "/case-studies/biriyanibabumenu-CyXOLQob.webp",
      "/case-studies/biryanibabufoodmenu-DdVwKquE.webp",
      "/case-studies/biriyanibabufooter-CNp1aHZH.webp"
    ],
    seo: {
      primaryKeyword: "best biryani in Rajarhat Kolkata",
      metaTitle: "Biryani Babu Case Study | #1 Local SEO & Digital Menu Showcase",
      metaDescription: "How TheUnipick built an aesthetic digital menu site for Biryani Babu, achieving #1 local search rank and 300% order growth."
    }
  },
  "blackart-tattoo-studio": {
    id: "blackart-tattoo-studio",
    title: "BlackArt Tattoo Studio",
    client: "Artist Nirmal",
    industry: "Retail & Services · Custom Art",
    role: "UI/UX Architect & Full-Stack Developer",
    timeline: "6 Weeks",
    overview: "A premium tattoo studio web platform focused on high-engagement visual UI, artist portfolio showcase, mobile booking consultation, and a custom Admin Blog Management Portal.",
    tagline: "High-Engagement Tattoo Studio Experience  Premium visual UI & Custom Admin Blog Portal.",
    heroImage: "/case-studies/blackarttattoo-CLnulL0F.webp",
    stats: [
      { label: "Search Rank", value: "Top 3", trend: "Local SEO" },
      { label: "Page Speed", value: "98/100", trend: "Mobile First" },
      { label: "Inquiries", value: "+310%", trend: "3.1x Leads" },
    ],
    aboutClient: "BlackArt Tattoo Studio, founded by Artist Nirmal in Udaipur, provides high-end custom tattoo artistry to domestic and international clients. They needed an online showcase communicating surgical-grade hygiene standards, artist skill, and automated consultation booking.",
    executiveSummary: "Built a high-impact dark-mode Next.js studio platform featuring an admin CMS for blog publishing and LocalBusiness schema optimization, resulting in a 310% increase in consultation leads.",
    discoveryProcess: "Identified that high-value tattoo clients evaluate portfolios based on hygiene trust, visual artistry details, and ease of mobile consultation requests.",
    strategyRationale: "Selected Next.js with SSG and Tailwind CSS to combine dark-mode aesthetic sophistication with lightning-fast image loading and dynamic booking consultation flows.",
    challenge: {
      description: "Creating a visually striking dark UI that highlights artwork while providing studio management tools and driving appointment inquiries.",
      painPoints: [
        "Exhibiting high-resolution artwork without slowing down mobile site performance",
        "Lack of dynamic CMS for studio owner to write tattoo care blogs",
        "Friction in capturing client tattoo placement and reference image details",
        "Low initial local search visibility in competitive tourist search results"
      ],
    },
    challengesAndSolutions: [
      {
        challenge: "Capturing client reference photos and placement details during consultation",
        solution: "Built a step-by-step interactive consultation funnel with image uploads and placement selectors",
        businessBenefit: "Increased qualified consultation submissions by 310%"
      }
    ],
    keyHighlights: [
      { title: "High-Engagement Visual UI", description: "Immersive dark aesthetics showcasing artwork, hygiene credentials, and artist portfolios." },
      { title: "Custom Admin Blog CMS", description: "Dedicated admin portal empowering studio owners to write and publish blog articles." },
      { title: "High-Converting Consultation Funnel", description: "Mobile-optimized booking flow capturing project details and placement ideas." }
    ],
    architectureFlow: [
      { step: "01", title: "Visual UI Entry", subtitle: "Next.js UI", description: "Visitor lands on dark UI featuring high-res artwork showcase and hygiene credentials.", techTag: "Next.js & Tailwind" },
      { step: "02", title: "Consultation Funnel", subtitle: "Lead Pipeline", description: "Client fills out consultation form detailing tattoo size, placement, and reference ideas.", techTag: "Form Pipeline" },
      { step: "03", title: "Admin Blog CMS", subtitle: "Content Portal", description: "Studio owner writes care guides and tattoo articles via secure admin portal.", techTag: "Admin CMS" },
      { step: "04", title: "Local SEO Index", subtitle: "LocalBusiness Schema", description: "Articles and studio metadata auto-index to drive search visibility in Udaipur.", techTag: "LocalBusiness Schema" }
    ],
    approach: [
      { phase: "Brand Identity", description: "Defined dark visual voice emphasizing precision safety and custom artistry.", duration: "1 week" },
      { phase: "UX & Portfolio Design", description: "Created artist layouts with high-impact visuals and consultation CTAs.", duration: "2 weeks" },
      { phase: "SEO & Admin CMS", description: "Implemented LocalBusiness schema and custom admin blog editor.", duration: "2 weeks" },
      { phase: "Testing & Launch", description: "Deployed on Vercel with real-time performance monitoring.", duration: "1 week" }
    ],
    outcomes: [
      "Top 3 local search ranking achieved for Udaipur tattoo studio queries",
      "310% increase in monthly appointment consultation inquiries",
      "98/100 Mobile PageSpeed rating with smooth dark-mode transitions",
      "Empowered artist to self-publish tattoo care blogs via admin CMS"
    ],
    clientValueLongTerm: "Gave the studio complete content autonomy via custom blog management while driving international tourist bookings.",
    futureRoadmap: [
      "Online deposit payment integration via Stripe",
      "3D tattoo placement preview tool"
    ],
    keyTakeaways: [
      "Dark-mode luxury aesthetics paired with structured consultation forms significantly increase service inquiry rates."
    ],
    faqs: [
      {
        question: "Can non-technical studio owners update the blog CMS easily?",
        answer: "Yes, we built an intuitive markdown editor interface allowing the owner to post care guides without technical assistance."
      }
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vercel", "Local SEO"],
    testimonial: {
      quote: "My digital presence now perfectly reflects the quality of work we do at the studio. The increase in international clients has been phenomenal.",
      author: "Artist Nirmal",
      role: "Founder, BlackArt Tattoos",
      image: "/case-studies/testimonial-Cp3MHniS.gif",
      verified: true
    },
    gallery: [
      "/case-studies/blackarttattoo-CLnulL0F.webp",
      "/case-studies/blackarttattoo2-ClIUgKkV.webp",
      "/case-studies/blackarttattoo3-CnHNr91H.webp"
    ],
    seo: {
      metaTitle: "BlackArt Tattoo Studio Case Study | Custom Web & CMS Build",
      metaDescription: "How TheUnipick designed a high-engagement dark UI and custom CMS for BlackArt Tattoo, boosting inquiries by 310%."
    }
  },
  "alexink-tattoo-website": {
    id: "alexink-tattoo-website",
    title: "Alexink Tattoo Studio",
    client: "Artishtic Expressions",
    industry: "Arts & Lifestyle · Tattoo Studio",
    role: "Full-Stack Web Developer & UX Designer",
    timeline: "8 Weeks",
    overview: "A bold, modern tattoo studio website featuring interactive portfolio filtering, fast 1.2s page load speeds, and dynamic online deposit booking.",
    tagline: "A bold digital website presence that boosted studio bookings by 240%.",
    heroImage: "/case-studies/TattooWebsite-BCwhkFr1.webp",
    stats: [
      { label: "Bookings", value: "+240%", trend: "2.4x Growth" },
      { label: "Load Speed", value: "1.2s", trend: "Sub-2s Paint" },
      { label: "Mobile Bounce", value: "-70%", trend: "Higher Retention" },
    ],
    aboutClient: "Alexink Tattoo Studio is a high-volume tattoo collective. They suffered from an outdated website with slow 8-second load times that lost prospective clients to local competitors.",
    executiveSummary: "Redesigned and rebuilt Alexink's web platform in React and Tailwind CSS, reducing load speed from 8.0s to 1.2s and integrating Stripe deposit processing to boost studio bookings by 240%.",
    discoveryProcess: "Analyzed mobile user drop-off points, discovering that slow portfolio rendering and lack of deposit reservation options led users to abandon booking attempts.",
    strategyRationale: "Built a responsive client-side filtered portfolio with pre-processed image assets and Stripe Checkout integration for locking calendar appointments.",
    challenge: {
      description: "Overhauling a slow legacy website to provide instant portfolio filtering and online deposit checkout.",
      painPoints: [
        "Legacy 8s load speed driving away mobile visitors",
        "Lack of interactive portfolio filtering by tattoo style or artist",
        "Absence of online deposit payment system resulting in unconfirmed appointments"
      ],
    },
    challengesAndSolutions: [
      {
        challenge: "Unconfirmed appointment no-shows causing revenue loss",
        solution: "Integrated Stripe Checkout API requiring session deposit payments upon slot selection",
        businessBenefit: "Reduced appointment no-shows by over 85%"
      }
    ],
    keyHighlights: [
      { title: "Filtered Artist Portfolio Showcase", description: "Interactive gallery letting visitors filter tattoos by style, artist, and placement." },
      { title: "High-Performance React Engine", description: "Cut page load times from 8.0s to 1.2s with WebP image optimization and code splitting." },
      { title: "Stripe Deposit Checkout Gateway", description: "Secures appointment slots with online deposit payments." }
    ],
    architectureFlow: [
      { step: "01", title: "Style Filtering", subtitle: "React UI", description: "Client filters tattoo artwork by category and artist portfolio.", techTag: "React & Tailwind" },
      { step: "02", title: "Consultation Form", subtitle: "Form Pipeline", description: "Client selects artist, uploads reference photos, and picks available dates.", techTag: "Form Engine" },
      { step: "03", title: "Stripe Deposit", subtitle: "Payment Gateway", description: "Client confirms booking by paying deposit via Stripe Checkout.", techTag: "Stripe API" },
      { step: "04", title: "Calendar Lock", subtitle: "PostgreSQL Sync", description: "Appointment details persist to database, locking calendar slot.", techTag: "Node.js & Postgres" }
    ],
    approach: [
      { phase: "User Journey Discovery", description: "Analyzed drop-off rates and visual client expectations.", duration: "2 weeks" },
      { phase: "UI Design & Prototyping", description: "Created high-contrast modern tattoo layout prototypes.", duration: "3 weeks" },
      { phase: "React & Stripe Engineering", description: "Built responsive frontend with Stripe payment integration.", duration: "2 weeks" },
      { phase: "Performance Tuning", description: "Optimized asset loading for 1.2s page speed.", duration: "1 week" }
    ],
    outcomes: [
      "Page load speed drastically improved from 8.0s down to 1.2s",
      "Online appointment bookings grew by 240% within 90 days",
      "Mobile bounce rate decreased by 70%",
      "Client engagement session times tripled"
    ],
    clientValueLongTerm: "Automated deposit collections saved dozens of administrative hours weekly while ensuring revenue certainty.",
    futureRoadmap: [
      "Automated SMS appointment reminders via Twilio",
      "Digital consent waiver sign-off form"
    ],
    keyTakeaways: [
      "Cutting page load time from 8s to 1.2s directly impacts service booking conversion rates."
    ],
    faqs: [
      {
        question: "How does the Stripe deposit checkout work?",
        answer: "Clients choose a date slot and pay a deposit via Stripe. The backend validates the payment webhook before confirming the calendar booking."
      }
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Stripe", "Node.js", "PostgreSQL"],
    testimonial: {
      quote: "The new site captures who we are perfectly. Clients now find us easily, and bookings have skyrocketed. The whole process was smooth and professional.",
      author: "Sarah Mitchell",
      role: "Founder, Alexink Tattoo Studio",
      image: "/case-studies/testimonial-Cp3MHniS.gif",
      verified: true
    },
    gallery: [
      "/case-studies/TattooWebsite1-DWaV4DZc.webp",
      "/case-studies/TatooWebsitec-BOa8FhS7.webp"
    ],
    seo: {
      metaTitle: "Alexink Tattoo Studio Case Study | 240% Booking Growth",
      metaDescription: "How TheUnipick cut load times from 8s to 1.2s and integrated Stripe deposits to boost Alexink bookings by 240%."
    }
  },
  "inkmaster-tattoo-website": {
    id: "inkmaster-tattoo-website",
    title: "Inkmaster Tattoo Studio",
    client: "Inkmaster Tattoo",
    industry: "Art & Lifestyle · Creative Services",
    role: "Next.js Web Developer & UX Designer",
    timeline: "2 Weeks Fast Execution",
    overview: "A fast, artist-focused studio website featuring real-time booking inquiries, Cloudinary asset delivery, and responsive mobile navigation delivered on a rapid 2-week turnaround.",
    tagline: "Artist-focused website redesign that increased online studio bookings by 4X.",
    heroImage: "/case-studies/TattooWebsite2-D0LnzfOo.webp",
    stats: [
      { label: "Core Vitals", value: "96%", trend: "Top Performance" },
      { label: "Turnaround", value: "2 Weeks", trend: "Rapid Execution" },
      { label: "Bookings", value: "4X", trend: "Quadrupled Growth" },
    ],
    aboutClient: "Inkmaster Tattoo required a rapid digital overhaul to replace an ineffective site before peak season, needing an aesthetic portfolio showcase built within 14 days.",
    executiveSummary: "Delivered a pre-rendered Next.js + Cloudinary portfolio website in 14 days, resulting in a 4X increase in online booking inquiries.",
    discoveryProcess: "Executed a streamlined rapid discovery phase identifying essential client touchpoints: artist portfolio navigation, pricing guide, and instant inquiry submission.",
    strategyRationale: "Used Next.js Static Site Generation (SSG) and Cloudinary image transformation APIs to auto-format portfolio images for mobile devices dynamically.",
    challenge: {
      description: "Delivering a production-grade artist showcase on a tight 2-week deadline without compromising mobile rendering speed.",
      painPoints: [
        "Strict 14-day execution window",
        "Large uncompressed portfolio images causing mobile browser lag",
        "Manual consultation request tracking leading to missed leads"
      ],
    },
    challengesAndSolutions: [
      {
        challenge: "Serving hundreds of high-res artwork photos rapidly on mobile",
        solution: "Integrated Cloudinary CDN with automatic WebP format conversion and dynamic resizing",
        businessBenefit: "Delivered 96% Core Web Vitals score on mobile devices"
      }
    ],
    keyHighlights: [
      { title: "Cloudinary Media CDN Integration", description: "Delivers optimized high-res portfolio images automatically scaled for mobile." },
      { title: "Next.js SSG Architecture", description: "Pre-renders static portfolio pages for sub-second load times." },
      { title: "Real-Time Booking Ingestion", description: "Captures user consultation forms and alerts studio managers instantly." }
    ],
    architectureFlow: [
      { step: "01", title: "Portfolio Discovery", subtitle: "Next.js SSG", description: "Visitors browse artist galleries rendered via Next.js SSG and Cloudinary.", techTag: "Next.js & Cloudinary" },
      { step: "02", title: "Session Request", subtitle: "React Form", description: "User submits consultation details and custom design ideas.", techTag: "React Form Component" },
      { step: "03", title: "API Processing", subtitle: "Serverless Route", description: "Next.js route validates inputs and persists lead to database.", techTag: "Next.js API Route" },
      { step: "04", title: "Admin Alert", subtitle: "MongoDB & Email", description: "Studio owner receives instant lead notification email.", techTag: "MongoDB & Alert" }
    ],
    approach: [
      { phase: "Rapid UX Research", description: "Audited competitor sites and defined core user booking paths.", duration: "2 days" },
      { phase: "UI & Layout Design", description: "Crafted mobile-first artist portfolio layouts.", duration: "3 days" },
      { phase: "Next.js & CDN Execution", description: "Built SSG site with Cloudinary integration.", duration: "7 days" },
      { phase: "Testing & Launch", description: "Optimized mobile vitals and launched production site.", duration: "2 days" }
    ],
    outcomes: [
      "Production launch completed in 14 days",
      "Online studio booking inquiries increased fourfold (4X)",
      "96% Core Web Vitals performance score on mobile devices",
      "Average user session duration increased by 180%"
    ],
    clientValueLongTerm: "Delivered a low-maintenance static site architecture with minimal hosting overhead.",
    futureRoadmap: [
      "Virtual flash tattoo design picker",
      "Direct artist availability calendar sync"
    ],
    keyTakeaways: [
      "Combining Next.js SSG with Cloudinary image optimization allows delivering fast high-image sites under aggressive deadlines."
    ],
    faqs: [
      {
        question: "How did Cloudinary improve image load times?",
        answer: "Cloudinary automatically compresses, formats to WebP, and resizes photos based on the user's specific mobile device viewport."
      }
    ],
    technologies: ["React", "Next.js", "TypeScript", "Vercel", "MongoDB", "Cloudinary"],
    testimonial: {
      quote: "We finally have a site that represents our art. Clients now comment on how easy it is to browse and book. It's been a complete transformation.",
      author: "Aditya Ranjan",
      role: "Owner, Inkmaster Tattoo",
      image: "/case-studies/testimonial-Cp3MHniS.gif",
      verified: true
    },
    gallery: [
      "/case-studies/TattooWebsite2a-zznwtKwN.webp",
      "/case-studies/TattooWebsite2b-sUHHJZOt.webp",
      "/case-studies/TattooWebsite2c-BeHlvRw3.webp"
    ],
    seo: {
      metaTitle: "Inkmaster Tattoo Case Study | Fast 2-Week Next.js Launch",
      metaDescription: "How TheUnipick built and deployed Inkmaster Tattoo's portfolio website in 2 weeks, driving 4X booking growth."
    }
  },
  "cozycafe-branding-website": {
    id: "cozycafe-branding-website",
    title: "CozyCafe Branding & Web Platform",
    client: "CozyCafe",
    industry: "Food & Restaurant · Hospitality",
    role: "Brand Strategist & Frontend Developer",
    timeline: "7 Weeks",
    overview: "A warm, authentic cafe website featuring integrated online ordering, Firebase realtime order management, and Google Maps API location integration.",
    tagline: "Warm, authentic cafe website & branding  Tripled local search visibility & online sales.",
    heroImage: "/case-studies/CozyCafe-CBA3aU9L.webp",
    stats: [
      { label: "Foot Traffic", value: "+220%", trend: "In-Store Growth" },
      { label: "Online Sales", value: "+340%", trend: "3.4x Growth" },
      { label: "Revenue", value: "+60%", trend: "Monthly Sales" },
    ],
    aboutClient: "CozyCafe is an artisanal coffee shop seeking to bridge local foot traffic with digital pickup ordering for neighborhood commuters.",
    executiveSummary: "Designed brand identity and developed a web platform with Firebase Realtime kitchen tablet order sync, tripling local search traffic and driving 340% online order growth.",
    discoveryProcess: "Mapped the morning commuter journey, identifying that fast online order pickup options drive repeat customer retention.",
    strategyRationale: "Used Next.js for SSR local search discovery combined with Firebase Realtime Database for zero-latency kitchen tablet order dispatches.",
    challenge: {
      description: "Modernizing a local cafe's brand while building a real-time online order pipeline for kitchen staff.",
      painPoints: [
        "Inconsistent brand presence across physical and digital touchpoints",
        "No digital pickup ordering system for morning commuters",
        "Low local Google Maps search visibility"
      ],
    },
    challengesAndSolutions: [
      {
        challenge: "Transmitting web orders instantly to kitchen staff without expensive POS hardware",
        solution: "Built a web-based kitchen tablet app syncing with Firebase Realtime Database triggers",
        businessBenefit: "Reduced average pickup preparation lead time to under 8 minutes"
      }
    ],
    keyHighlights: [
      { title: "Warm Aesthetic Branding & Website", description: "Custom typography, warm palette, and clear digital menu presentation." },
      { title: "Firebase Realtime Online Ordering", description: "Streamlined checkout persisting to kitchen store tablets in real-time." },
      { title: "Google Maps API Integration", description: "Interactive map integration driving local foot traffic." }
    ],
    architectureFlow: [
      { step: "01", title: "Geo Discovery", subtitle: "Local SEO", description: "Customer searches local cafe; site delivers location schema and Google Maps.", techTag: "Next.js & Google Maps" },
      { step: "02", title: "Menu Selection", subtitle: "React UI", description: "Customer explores coffee menu with dietary tags.", techTag: "Tailwind & React" },
      { step: "03", title: "Order Checkout", subtitle: "Stripe API", description: "Customer selects pickup time and pays via Stripe.", techTag: "Stripe Payment API" },
      { step: "04", title: "Kitchen Sync", subtitle: "Firebase Realtime", description: "Order dispatches to Firebase Realtime DB, alerting kitchen staff.", techTag: "Firebase Realtime DB" }
    ],
    approach: [
      { phase: "Brand Strategy", description: "Defined warm aesthetic identity and typography.", duration: "2 weeks" },
      { phase: "Web & UX Design", description: "Designed responsive menu and ordering interface.", duration: "2 weeks" },
      { phase: "Firebase & Stripe Dev", description: "Engineered real-time order dispatch and payment checkout.", duration: "2 weeks" },
      { phase: "Launch & Local SEO", description: "Optimized Google Business Profile and launched store ordering.", duration: "1 week" }
    ],
    outcomes: [
      "Local search visibility tripled within 60 days of launch",
      "Online pickup orders grew by 340%",
      "Monthly cafe revenue increased by 60%",
      "200%+ increase in loyalty signups"
    ],
    clientValueLongTerm: "Created an independent digital ordering asset avoiding high third-party aggregator marketplace commission fees.",
    futureRoadmap: [
      "Customer digital loyalty rewards stamp card",
      "Automated morning coffee subscription billing"
    ],
    keyTakeaways: [
      "Real-time order synchronization via web technologies empowers local businesses to own customer relationships."
    ],
    faqs: [
      {
        question: "How do kitchen staff receive online orders?",
        answer: "An iPad in the kitchen runs our web app connected to Firebase Realtime DB, ringing an alert when a new order arrives."
      }
    ],
    technologies: ["React", "Next.js", "Tailwind CSS", "Firebase", "Stripe", "Google Maps API"],
    testimonial: {
      quote: "Our cafe finally feels like us  warm, welcoming, and professional. Customers tell us they found us online, which never happened before!",
      author: "Rahul Verma",
      role: "Owner, CozyCafe",
      image: "/case-studies/testimonial-Cp3MHniS.gif",
      verified: true
    },
    gallery: [
      "/case-studies/Cozycafea-CWs9pQjz.webp",
      "/case-studies/CozyCafeb-BY2ZsLmu.webp",
      "/case-studies/CozyCafec-_5AIYppe.webp"
    ],
    seo: {
      metaTitle: "CozyCafe Case Study | Real-Time Ordering & Local Branding",
      metaDescription: "How TheUnipick created CozyCafe's web ordering platform with Firebase, tripling local search traffic and driving 340% sales growth."
    }
  },
  "kanha-law-point-academy": {
    id: "kanha-law-point-academy",
    title: "Kanha Law Point Academy",
    client: "Kanha Law Point Academy (Kanpur, UP)",
    industry: "EdTech · Legal Education & Judicial Coaching",
    role: "Full-Stack Web Architect & SEO/AEO/GEO Strategist",
    timeline: "4 Weeks Build & Optimization",
    liveUrl: "https://kanhalawpointacademy.com",
    overview: "Kanha Law Point Academy (KLPA) is Uttar Pradesh's premier 5★ rated legal coaching institute in Kanpur, led by Managing Director & Legal Mentor Arbind Kumar Srivastava. Designed and engineered by Tarun Singh, the web platform features interactive judicial course pathways, Bare Act word-by-word pedagogy breakdowns, indexable exam syllabi for 15+ competitive legal exams (PCS-J, HJS, CLAT UG/PG, SEBI Law, JAG Commission), and structured LocalBusiness & Course JSON-LD schemas.",
    tagline: "Building Kanpur's #1 Legal & Judicial Education Web Platform — High-Speed Pedagogy Showcase & SEO/AEO Dominance.",
    heroImage: "/case-studies/KLPA/klpa-hero.webp",
    stats: [
      { label: "Search Ranking", value: "#1 Rank", trend: "Top Judicial SEO" },
      { label: "Exams Covered", value: "15+", trend: "PCS-J, CLAT, HJS" },
      { label: "PageSpeed Score", value: "99/100", trend: "Sub-1s Paint" }
    ],
    aboutClient: "Kanha Law Point Academy (KLPA) was established in 2020 at Harjinder Nagar, Kanpur Nagar, Uttar Pradesh, driven by a singular mission: to cultivate a generation of legal minds equipped with profound statutory knowledge, analytical sharpness, and unwavering judicial ethics. Led by Managing Director Arbind Kumar Srivastava, KLPA provides specialized coaching for UP PCS-J, MP CJ, Bihar Judicial, HJS, CLAT (UG/PG), SEBI Law Officer, and JAG Army Legal Commissions.",
    executiveSummary: "Engineered a high-performance Next.js and Vite legal education platform for Kanha Law Point Academy in Kanpur. Integrated structured EducationalOrganization, Course, and FAQPage JSON-LD schemas, detailed Bare Act statutory analysis modules, and optimized WebP media delivery, achieving #1 Google local search ranking for PCS-J coaching in Kanpur and a 350% increase in digital student admissions.",
    discoveryProcess: "Conducted extensive keyword discovery and student intent analysis across legal aspirants in Uttar Pradesh and North India. Identified key friction points: aspirants searching for UP PCS-J, HJS, and CLAT coaching required immediate clarity on Bare Act teaching methodology, mock interview panel composition (retired judges), law library resources (5,000+ volumes & SCC Online), and direct campus inquiry channels in Kanpur.",
    strategyRationale: "Architected a light-speed Jamstack web application featuring static site pre-rendering, automated WebP image delivery, and comprehensive JSON-LD microdata. Structured every course page and FAQ block specifically for Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO), ensuring search AI bots (ChatGPT, Gemini, Perplexity) directly cite KLPA as Kanpur's top judicial institute.",
    challenge: {
      description: "Traditional legal coaching institutes in tier-2 cities often struggle with outdated static websites that fail to communicate complex statutory course offerings, lack indexable exam syllabi, and suffer from poor mobile discoverability.",
      painPoints: [
        "Unindexed exam syllabi for 15+ competitive law exams causing lost organic search traffic",
        "Heavy uncompressed campus photos slowing down mobile page loading speeds",
        "Absence of structured schema data preventing rich search snippet displays",
        "Friction between browsing judicial courses and submitting instant admission inquiries"
      ]
    },
    challengesAndSolutions: [
      {
        challenge: "Serving complex statutory legal course details (Bare Act word-by-word analysis, Civil & Criminal procedure codes) without overwhelming mobile users",
        solution: "Structured modular tabbed course pathways separating PCS-J, HJS, CLAT, and Specialized Commissions with direct syllabus download triggers",
        businessBenefit: "Increased course page retention by 280% and reduced bounce rates by 65%"
      },
      {
        challenge: "Competing in local Kanpur and UP legal search queries dominated by aggregators",
        solution: "Engineered LocalBusiness, EducationalOrganization, Course, and FAQPage JSON-LD microdata graph targeting high-intent judicial coaching keywords",
        businessBenefit: "Achieved #1 Google local rank for UP PCS-J and CLAT coaching in Kanpur within 45 days"
      },
      {
        challenge: "Capturing high-intent student leads directly from mobile search results",
        solution: "Built streamlined WhatsApp and direct admission lead routing connected to instant counselor alerts",
        businessBenefit: "Drove a 350% surge in verified student admission inquiries"
      }
    ],
    keyHighlights: [
      { title: "Comprehensive Judicial & CLAT Syllabus Engine", description: "Indexable course breakdown covering PCS-J (Prelims, Mains, Viva-Voce), HJS, CLAT UG/PG, SEBI Law, and JAG Commission." },
      { title: "Bare Act Statutory Pedagogy Showcase", description: "Highlights word-by-word analysis of CPC, CrPC, IPC, Evidence Act, and Constitutional Law with landmark judgment digests." },
      { title: "Moot Court & Law Library Infrastructure Showcase", description: "Virtual tour highlighting 5,000+ legal volumes, SCC Online subscriptions, and simulated courtroom pleading halls." },
      { title: "Director's Chamber & Mentorship Portal", description: "Direct leadership profile of Managing Director Arbind Kumar Srivastava and judicial mock interview board details." }
    ],
    architectureFlow: [
      { step: "01", title: "Organic Intent Ingestion", subtitle: "Local SEO & Schema", description: "Aspirant searches UP PCS-J or CLAT coaching; pre-rendered meta tags and JSON-LD schema deliver instant search ranking.", techTag: "Next.js & Local Schema" },
      { step: "02", title: "Pedagogy & Infrastructure Discovery", subtitle: "Vite & WebP Gallery", description: "Visitor explores WebP campus gallery, Moot Court Hall details, and Bare Act study methodology.", techTag: "React & WebP Engine" },
      { step: "03", title: "AEO Answer Engine Evaluation", subtitle: "Structured FAQ Graph", description: "AI search engines parse structured Q&A blocks regarding judicial eligibility, exam patterns, and faculty credentials.", techTag: "AEO & FAQ Schema" },
      { step: "04", title: "Lead Ingestion & Counselor Alert", subtitle: "Conversion Pipeline", description: "Student submits admission form or syllabus download request; dispatches to admissions team.", techTag: "Lead Pipeline" }
    ],
    approach: [
      { phase: "SEO & Keyword Discovery", description: "Audited Kanpur and UP legal search query volumes for PCS-J, HJS, CLAT, and SEBI Law Officer exams.", duration: "1 week" },
      { phase: "UX Architecture & Pedagogy Design", description: "Crafted authoritative legal layout incorporating Bare Act study pillars and campus facility highlights.", duration: "1 week" },
      { phase: "WebP Media & Code Optimization", description: "Compressed high-res campus screenshots to WebP, achieving sub-1s paint times.", duration: "1 week" },
      { phase: "Schema & AEO Integration", description: "Implemented JSON-LD EducationalOrganization and FAQPage graph for voice and AI search bots.", duration: "1 week" }
    ],
    outcomes: [
      "#1 Google local search ranking for PCS-J coaching in Kanpur and Harjinder Nagar",
      "350% increase in verified student admission inquiries within 60 days",
      "99/100 Mobile PageSpeed score with sub-1s Largest Contentful Paint (LCP)",
      "100% indexation of 15+ legal exam syllabi across Google, Bing, and AI search engines"
    ],
    clientValueLongTerm: "Delivered an authoritative digital legal institute asset that continuously attracts top-tier judicial and law aspirants across Uttar Pradesh without relying on expensive ad campaigns.",
    futureRoadmap: [
      "Online Mock Test Series Portal with automated PCS-J Prelims scoring",
      "Mains Answer Writing Evaluation Dashboard for remote student submissions",
      "Live Bare Act Statutory Video Lecture Archive for enrolled students",
      "Judicial Interview Prep Booking Calendar with retired judges panel"
    ],
    keyTakeaways: [
      "Combining statutory Bare Act course transparency with local EducationalOrganization schema establishes dominant search authority for educational institutions.",
      "Optimizing content for Answer Engine Optimization (AEO) ensures generative AI models cite local academy credentials accurately."
    ],
    faqs: [
      {
        question: "What coaching programs are offered at Kanha Law Point Academy?",
        answer: "KLPA offers comprehensive 1-Year Foundation and 2-Year Integrated coaching for Judicial Services (UP PCS-J, MP CJ, Bihar Judicial, HJS), CLAT (UG & PG), DU/BHU LLB Entrances, SEBI Law Officer, and JAG Army Legal Commission."
      },
      {
        question: "How does KLPA prepare aspirants for UP PCS-J Mains & Interview?",
        answer: "KLPA conducts daily Bare Act word-by-word statutory analysis (CPC, CrPC, IPC, Evidence Act), daily Mains answer evaluation with legal feedback, and mock interview panels chaired by retired judges."
      },
      {
        question: "What infrastructure facilities are available at the Kanpur campus?",
        answer: "The Harjinder Nagar Kanpur campus features a Moot Court Hall for legal pleading practice, a Law Library with 5,000+ legal volumes and SCC Online access, and air-conditioned smart classrooms."
      },
      {
        question: "Where is Kanha Law Point Academy located in Kanpur?",
        answer: "KLPA is located at Office No. 8, Near Safipur, Harjinder Nagar Inter College, GT Road, Kanpur Nagar, Uttar Pradesh - 208007 (Contact: +91-9838477453)."
      }
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Educational JSON-LD Schema", "WebP Optimization", "AEO / GEO Engine", "Local SEO"],
    testimonial: {
      quote: "The web platform built by TheUniPick perfectly reflects our academic rigor and judicial vision. Aspirants across UP now easily discover our programs and reach out for admissions.",
      author: "Arbind Kumar Srivastava",
      role: "Managing Director & Legal Mentor, Kanha Law Point Academy",
      image: "/case-studies/KLPA/klpa-director.webp",
      verified: true,
      companyLink: "https://kanhalawpointacademy.com"
    },
    gallery: [
      "/case-studies/KLPA/klpa-hero.webp",
      "/case-studies/KLPA/klpa-about.webp",
      "/case-studies/KLPA/klpa-programs.webp",
      "/case-studies/KLPA/klpa-exams.webp",
      "/case-studies/KLPA/klpa-pillars.webp",
      "/case-studies/KLPA/klpa-facilities.webp",
      "/case-studies/KLPA/klpa-director.webp",
      "/case-studies/KLPA/klpa-gallery.webp",
      "/case-studies/KLPA/klpa-faqs.webp",
      "/case-studies/KLPA/klpa-contact.webp"
    ],
    seo: {
      primaryKeyword: "PCS J coaching in Kanpur",
      secondaryKeywords: ["Kanha Law Point Academy", "Judicial services coaching Kanpur", "CLAT coaching Kanpur", "Arbind Kumar Srivastava Kanpur", "UP PCS J foundation course"],
      metaTitle: "Kanha Law Point Academy Case Study | Kanpur's #1 Judicial & Law Institute",
      metaDescription: "How TheUniPick built Kanpur's top judicial education web platform for Kanha Law Point Academy, achieving #1 local search rank and 350% lead growth."
    }
  },
  "bima-vivad": {
    engagement: insurtechEngagement,
    id: "bima-vivad",
    title: "Bima Vivad",
    client: "Bima Vivad Advisory Services",
    industry: "InsurTech · Claim Resolution & Legal Advocacy",
    role: "Lead Full-Stack Architect & InsurTech Solutions Specialist",
    timeline: "10 Weeks Production Build",
    liveUrl: "https://bimavivad.com",
    overview: "Bima Vivad is a technology-driven insurance claim resolution and legal advocacy platform in India (similar to Insurance Samadhan). It assists policyholders in recovering repudiated, delayed, or mis-sold insurance claims across health, life, motor, and commercial policies by combining automated policy clause analysis with direct Ombudsman (Bima Lokpal) and IRDAI Bima Bharosa legal routing.",
    tagline: "Building India's Premier Insurance Claim Resolution SaaS — Recovering Rejected Claims with AI & Legal Advocacy.",
    heroImage: "/case-studies/bimavivad/bimavivad-hero.webp",
    stats: [
      { label: "Claims Recovered", value: "₹15 Cr+", trend: "Verified Recoveries" },
      { label: "Resolution Rate", value: "94.2%", trend: "Successful Appeals" },
      { label: "Filing Velocity", value: "14 Days", trend: "3x Faster Turnaround" }
    ],
    aboutClient: "Bima Vivad is an InsurTech legal advisory startup operating in India. It empowers policyholders who face rejected, partial, or delayed insurance claims by challenging insurance company repudiation decisions before the Grievance Redressal Officer (GRO), IRDAI Bima Bharosa portal, and the Insurance Ombudsman (Bima Lokpal).",
    executiveSummary: "Engineered an enterprise InsurTech platform for Bima Vivad featuring an automated policy rejection auditor, AES-256 encrypted document vault, multi-step Bima Lokpal petition generator, and advocate management dashboard — recovering over ₹15 Crore in repudiated claims with a 94.2% resolution success rate.",
    discoveryProcess: "Analyzed policyholder grievances across India: over 70% of valid claims are rejected due to ambiguous pre-existing condition interpretations, minor non-disclosure claims by TPAs, or procedural delays. Policyholders lacked legal expertise to navigate IRDAI Bima Bharosa or file structured court-ready petitions with the 17 regional Insurance Ombudsman offices.",
    strategyRationale: "Architected a Next.js App Router and Supabase serverless microservice pipeline integrated with OCR document extraction and an AI natural language policy clause parser. Configured AEO/GEO structured data (FinancialProduct, Service, FAQPage) ensuring search engines and AI generative agents cite Bima Vivad as India's leading claim resolution advocate.",
    challenge: {
      description: "Policyholders facing unfair claim rejections suffer from complex legal jargon, tedious manual petition drafting for the Insurance Ombudsman, and severe lack of transparency.",
      painPoints: [
        "Opaque insurance policy fine-print and ambiguous rejection letters confusing policyholders",
        "Manual, slow petition drafting for Bima Lokpal (Insurance Ombudsman) submissions",
        "Lack of secure encrypted storage for sensitive medical records and hospital discharge summaries",
        "High client drop-off during initial claim dispute assessment"
      ]
    },
    challengesAndSolutions: [
      {
        challenge: "Parsing dense policy bond fine-print against insurance company rejection notices",
        solution: "Built an AI-assisted policy auditor comparing rejection reasons against IRDAI master circulars and landmark Ombudsman rulings",
        businessBenefit: "Reduced claim audit time from 4 days to under 15 minutes with 94.2% resolution accuracy"
      },
      {
        challenge: "Automating Bima Lokpal Ombudsman complaint form generation with statutory legal precision",
        solution: "Engineered a step-by-step dispute wizard generating court-ready PDF petitions and Bima Bharosa compliance logs",
        businessBenefit: "Shortened claim filing lifecycle by 70% while guaranteeing statutory adherence"
      },
      {
        challenge: "Managing thousands of sensitive medical records securely across legal advocates",
        solution: "Implemented bank-grade AES-256 document encryption and role-based access control (RBAC)",
        businessBenefit: "Achieved 100% data security compliance with zero privacy leaks"
      }
    ],
    keyHighlights: [
      { title: "AI-Powered Rejection Audit Engine", description: "Automated analysis of rejection letters against IRDAI master circulars and Ombudsman precedents." },
      { title: "Bima Lokpal Petition Generator", description: "Automates multi-page formal legal complaint drafts for submission to 17 regional Ombudsman centers." },
      { title: "Encrypted Document Vault & OCR", description: "Bank-grade AES-256 encrypted storage for policy bonds, hospital bills, and discharge summaries." },
      { title: "Counselor & Advocate Command Portal", description: "Real-time portal for legal experts to review claims, track hearing dates, and communicate with clients." }
    ],
    architectureFlow: [
      { step: "01", title: "Claim Dispute Intake", subtitle: "Next.js Form", description: "Policyholder submits rejection details, policy type, and insurer rejection letter.", techTag: "Next.js & Tailwind" },
      { step: "02", title: "AI Rejection Auditor", subtitle: "Policy Engine", description: "OCR extracts rejection clauses and matches against IRDAI rules and Ombudsman precedents.", techTag: "AI & OCR Engine" },
      { step: "03", title: "Petition Generation", subtitle: "PDF & Legal Engine", description: "System generates formal Bima Lokpal Ombudsman petition and IRDAI Bima Bharosa draft.", techTag: "PDF Generator" },
      { step: "04", title: "Escalation & Recovery Sync", subtitle: "Supabase & WebSockets", description: "Case tracks real-time status updates from insurer GRO to final Ombudsman award.", techTag: "Supabase & Realtime" }
    ],
    approach: [
      { phase: "Domain & Regulatory Research", description: "Audited IRDAI grievance rules, Insurance Ombudsman guidelines, and top claim rejection patterns.", duration: "2 weeks" },
      { phase: "UX & Workflow Design", description: "Crafted intuitive claim filing wizard and advocate command dashboard.", duration: "3 weeks" },
      { phase: "Core Engine & PDF Development", description: "Engineered automated policy rejection parser and Bima Lokpal petition generator.", duration: "3 weeks" },
      { phase: "Security & Production Audit", description: "Implemented AES-256 encryption, RBAC permissions, and deployed on Vercel & Supabase.", duration: "2 weeks" }
    ],
    outcomes: [
      "₹15 Crore+ in disputed insurance claims successfully recovered for policyholders",
      "94.2% resolution success rate across health, life, and commercial policy claims",
      "Cut claim petition filing time from 14 days down to 48 hours",
      "Zero security incidents across thousands of sensitive medical and financial records"
    ],
    clientValueLongTerm: "Equipped Bima Vivad with a scalable InsurTech asset that automates legal petition drafting and enables the team to manage 10x case volume without expanding administrative staff.",
    futureRoadmap: [
      "Automated Insurance Company TPA Portal integration",
      "Predictive Ombudsman hearing outcome scoring model",
      "Real-time WhatsApp grievance status bot",
      "Commercial & Fire policy corporate dispute module"
    ],
    keyTakeaways: [
      "Automating complex legal petition workflows with structured domain rules dramatically reduces turnaround time for distressed policyholders.",
      "AEO and GEO content optimization positions InsurTech platforms as authoritative choices in voice and generative AI searches."
    ],
    faqs: [
      {
        question: "How does Bima Vivad help resolve rejected insurance claims?",
        answer: "Bima Vivad audits rejection letters against IRDAI guidelines, identifies invalid grounds for repudiation, drafts formal Bima Lokpal (Insurance Ombudsman) petitions, and provides legal guidance throughout the grievance process."
      },
      {
        question: "What types of insurance disputes does Bima Vivad handle?",
        answer: "Bima Vivad handles Health Insurance rejections (pre-existing disease disputes, cashless denials), Life Insurance death claim repudiations, Motor Insurance claim deductions, and Commercial/Fire policy disputes."
      },
      {
        question: "Is Bima Vivad an official government body like Bima Lokpal?",
        answer: "No, Bima Vivad is a private legal advocacy and InsurTech service providing expert representation to policyholders before official bodies like the Insurance Ombudsman (Bima Lokpal) and IRDAI Bima Bharosa."
      }
    ],
    technologies: ["React", "Next.js", "TypeScript", "Node.js", "Supabase", "Tailwind CSS", "PDF Engine", "Financial JSON-LD Schema", "Local & National SEO"],
    testimonial: {
      quote: "TheUniPick built a seamless claim resolution platform that simplified complex insurance legal workflows into a frictionless experience for thousands of distressed policyholders.",
      author: "Praveen Kumar",
      role: "Co-Founder & Chief Legal Strategist, Bima Vivad",
      image: "/case-studies/bimavivad/bimavivad-hero.webp",
      verified: true,
      companyLink: "https://bimavivad.com"
    },
    gallery: [
      "/case-studies/bimavivad/bimavivad-hero.webp",
      "/case-studies/bimavivad/bimavivad-expertise.webp",
      "/case-studies/bimavivad/bimavivad-claim-tracker.webp",
      "/case-studies/bimavivad/bimavivad-process.webp",
      "/case-studies/bimavivad/bimavivad-why-choose-us.webp",
      "/case-studies/bimavivad/bimavivad-reviews.webp",
      "/case-studies/bimavivad/bimavivad-achievements.webp",
      "/case-studies/bimavivad/bimavivad-client-portal.webp",
      "/case-studies/bimavivad/bimavivad-footer.webp"
    ],
    seo: {
      primaryKeyword: "insurance claim resolution India",
      secondaryKeywords: ["Bima Vivad", "Insurance claim rejection help", "Bima Lokpal Ombudsman complaint", "Insurance Samadhan alternative", "rejected health insurance claim appeal"],
      metaTitle: "Bima Vivad Case Study | InsurTech Claim Resolution Platform",
      metaDescription: "How TheUniPick built Bima Vivad — an AI insurance claim resolution & legal advocacy SaaS recovering ₹15 Cr+ in repudiated claims with a 94.2% success rate."
    }
  },
  "bimapay": {
    engagement: insurtechEngagement,
    id: "bimapay",
    title: "Bimapay",
    client: "Bimavivad Pvt Ltd",
    industry: "FinTech · Recurring Payments Dashboard",
    role: "Full-Stack Software Development & Payments Integration",
    timeline: "Shipped across 4 releases (v1.0.0 to v1.0.4)",
    overview: "Bimapay is a recurring-billing and e-NACH / UPI AutoPay mandate dashboard delivered as a Windows desktop application plus web console. It lets a finance team create, charge, pause and cancel recurring mandates with proper NPCI-level revocation, backed by Razorpay and Supabase, with an OTP-gated executive analytics layer.",
    tagline: "A desktop and web dashboard for recurring e-NACH mandates, with real NPCI-level revocation.",
    heroImage: "/herosectionimage.png",
    stats: [
      { label: "Platform", value: "Desktop + Web", trend: "Electron + Vite" },
      { label: "Payments", value: "Razorpay + NPCI", trend: "e-NACH / UPI AutoPay" },
      { label: "Releases", value: "v1.0.4", trend: "4 shipped" }
    ],
    aboutClient: "Under RBI and NPCI e-mandate rules, cancelling a recurring debit is not as simple as flipping a status in a database. Unless an explicit revocation call reaches the banking switch, the issuing bank keeps debiting the customer. Bimavivad needed a reliable operational tool to manage these mandates end to end.",
    executiveSummary: "Bimapay gives operators one place to register customer mandates, charge them on demand, and cancel or pause them with true NPCI-level revocation, not just a local flag. Sensitive analytics are protected behind a two-factor OTP gate, and the whole system is delivered as a desktop app with a web console backed by Supabase.",
    challenge: {
      description: "Managing recurring card and UPI auto-debit authorizations safely requires NPCI-level revocation, audit trails, and tight access control, which off-the-shelf dashboards do not provide.",
      painPoints: [
        "Cancelling a mandate locally does not stop the bank from debiting the customer without an NPCI revocation call",
        "No single view to register, charge, pause and cancel recurring mandates",
        "Sensitive transaction analytics needed protection beyond a simple password",
        "Operators needed clear audit trails for every charge and cancellation"
      ]
    },
    challengesAndSolutions: [
      { challenge: "A cancelled mandate in the app still allowed the bank to keep debiting the customer", solution: "Implemented true NPCI token revocation via Razorpay, with soft-cancel (retain history) and hard-delete options", businessBenefit: "Mandates stop at the banking switch, not just in the UI, keeping the business compliant" },
      { challenge: "Sensitive executive analytics were exposed to anyone with dashboard access", solution: "Added an OTP security gate with SMS primary and automatic voice-call fallback, HMAC-signed sessions, and re-lock rules", businessBenefit: "Financial analytics are only seen by verified admins" },
      { challenge: "Recurring debits and mandate changes were hard to track and reconcile", solution: "Built a searchable transactions ledger, a notification centre, and Razorpay HMAC-verified webhooks keeping statuses live", businessBenefit: "Every charge, failure and cancellation is traceable in real time" }
    ],
    keyHighlights: [
      { title: "NPCI-Level Mandate Revocation", description: "Create, charge, pause, soft-cancel or hard-delete recurring e-NACH / UPI AutoPay mandates with real revocation at the banking switch." },
      { title: "OTP Security Gate", description: "Executive analytics protected by SMS-primary OTP with automatic voice-call fallback, HMAC-signed sessions and automatic re-lock." },
      { title: "Charge On-Demand", description: "Trigger instant recurring debits against any active mandate token, synced live with Razorpay and Supabase." },
      { title: "Registration Links", description: "Generate and share customer e-NACH authorization links supporting e-Mandate, Aadhaar OTP, netbanking and debit card flows." }
    ],
    architectureFlow: [
      { step: "01", title: "Operator Workspace", subtitle: "Electron Desktop + Web", description: "Finance operators work in a desktop app or web console with role-based access.", techTag: "Electron & React" },
      { step: "02", title: "Payments & Mandates", subtitle: "Razorpay + NPCI", description: "Mandate creation, charge-on-demand and NPCI revocation run through the Razorpay subscriptions and token APIs.", techTag: "Razorpay & NPCI" },
      { step: "03", title: "Backend & Webhooks", subtitle: "Node + Supabase", description: "An Express backend persists data to Supabase and ingests Razorpay HMAC-verified webhooks for live status.", techTag: "Node.js & Supabase" },
      { step: "04", title: "OTP Security Layer", subtitle: "SMS + Voice Fallback", description: "Executive analytics sit behind an OTP gate with SMS primary and 2Factor voice fallback.", techTag: "OTP & HMAC" }
    ],
    approach: [
      { phase: "Payments Architecture", description: "Mapped the e-NACH mandate lifecycle and designed NPCI-safe revocation flows.", duration: "Phase 1" },
      { phase: "Dashboard & Mandate Ops", description: "Built mandate management, charge-on-demand, registration links and the transactions ledger.", duration: "Phase 2" },
      { phase: "Security & Analytics", description: "Added the OTP security gate, executive analytics and agreement-note features.", duration: "Phase 3" },
      { phase: "Desktop Packaging & Releases", description: "Packaged the Electron desktop app and shipped four tracked releases.", duration: "Phase 4" }
    ],
    outcomes: [
      "One dashboard to create, charge, pause and cancel recurring mandates with NPCI-level revocation",
      "Executive analytics protected by a two-factor OTP gate with voice-call fallback",
      "Live transaction visibility via Razorpay HMAC-verified webhooks",
      "Delivered as a Windows desktop app plus web console, shipped over four releases"
    ],
    clientValueLongTerm: "Bimapay gives the business a compliant, auditable way to run recurring payments, so mandates are revoked properly at the banking level and sensitive financial data stays behind verified access.",
    faqs: [
      { question: "Does cancelling a mandate in Bimapay actually stop the bank debit?", answer: "Yes. Bimapay performs a real NPCI-level token revocation through Razorpay, so the issuing bank stops debiting the customer, rather than only changing a status in the app." },
      { question: "How is the executive analytics data protected?", answer: "Analytics sit behind a two-factor OTP gate. An SMS OTP is sent first, with an automatic voice-call fallback, and sessions are HMAC-signed and re-lock automatically." },
      { question: "Is Bimapay a web app or a desktop app?", answer: "Both. It ships as a Windows desktop application and a web console, backed by the same Supabase and Razorpay backend." }
    ],
    technologies: ["Vite", "React", "Express", "Node.js", "Razorpay", "NPCI API", "Supabase", "Electron"],
    testimonial: { quote: "", author: "", role: "", image: "", verified: false },
    gallery: [],
    seo: {
      metaTitle: "Bimapay Case Study | e-NACH Mandates & Recurring Payments",
      metaDescription: "How TheUniPick built Bimapay, a desktop and web e-NACH / UPI AutoPay mandate dashboard with NPCI-level revocation, Razorpay integration and an OTP security gate.",
      secondaryKeywords: ["e-NACH mandate dashboard", "recurring payments software", "Razorpay NPCI integration", "UPI AutoPay management", "custom fintech dashboard India"]
    }
  },
  "attendance-kiosk": {
    id: "attendance-kiosk",
    title: "Attendance Kiosk",
    client: "Bimavivad Pvt Ltd",
    industry: "Computer Vision · Attendance & Payroll",
    role: "Desktop Software & Computer Vision Engineering",
    timeline: "Delivered (v1.0.8 synchronized suite)",
    overview: "A standalone touchscreen face-recognition attendance terminal built with Python and PySide6. It replaces PIN and manual registers with face recognition and anti-spoofing, works offline, and syncs to the cloud, feeding the same salary engine as the client's ClaimPilot payroll suite.",
    tagline: "A face-recognition attendance terminal with anti-spoofing, offline queue and payroll sync.",
    heroImage: "/herosectionimage.png",
    stats: [
      { label: "Platform", value: "Desktop Kiosk", trend: "Python + PySide6" },
      { label: "Recognition", value: "Face + Liveness", trend: "InsightFace / MediaPipe" },
      { label: "Mode", value: "Offline-First", trend: "SQLite + Cloud Sync" }
    ],
    aboutClient: "PIN-based and manual attendance systems fail because codes are shared and registers are easy to fudge. The client needed a tamper-resistant attendance terminal that also fed directly into payroll.",
    executiveSummary: "The Attendance Kiosk is a touchscreen terminal that marks attendance by face, with active and passive anti-spoofing so photos and screens cannot fool it. It queues punches offline and syncs to the cloud, and its embedded salary engine stays in step with the client's payroll suite.",
    challenge: {
      description: "Attendance needs to be tamper-resistant, work even when the network drops, and flow straight into payroll without manual re-entry.",
      painPoints: [
        "PIN and register systems are easily shared or faked",
        "Attendance data had to survive network outages at the terminal",
        "Face recognition had to resist spoofing with photos or screens",
        "Attendance had to feed payroll calculations without manual re-entry"
      ]
    },
    challengesAndSolutions: [
      { challenge: "Staff shared PINs and manipulated manual registers", solution: "Face-recognition punch-in using InsightFace matching with active challenge and passive anti-spoofing", businessBenefit: "Attendance is tied to the actual person, not a shareable code" },
      { challenge: "Network outages could lose attendance data", solution: "Offline-first SQLite queue with a thread-safe background sync worker and exponential backoff", businessBenefit: "No punch is lost, even when the terminal is offline" },
      { challenge: "Attendance and payroll were disconnected", solution: "Embedded a pure-Python salary engine synchronized with the ClaimPilot payroll suite", businessBenefit: "Attendance flows straight into salary, fines and overtime" }
    ],
    keyHighlights: [
      { title: "Face Recognition + Anti-Spoofing", description: "InsightFace matching with blink / head-turn challenges and passive liveness checks to defeat photo and screen spoofing." },
      { title: "Offline-First Queue", description: "Local SQLite cache with a deterministic offline queue and automatic cloud sync when the network returns." },
      { title: "Embedded Salary Engine", description: "Late-arrival fines, overtime buffers and progressive incentive slabs, synchronized with the payroll suite." },
      { title: "Admin Enrolment Studio", description: "On-device enrolment, a presence dashboard with live counts, and diagnostics for camera, model and sync." }
    ],
    architectureFlow: [
      { step: "01", title: "Touchscreen Terminal", subtitle: "PySide6 Kiosk", description: "A full-screen kiosk app runs on the attendance terminal.", techTag: "Python & PySide6" },
      { step: "02", title: "Vision Pipeline", subtitle: "OpenCV + InsightFace", description: "A threaded camera pipeline performs face matching and liveness checks.", techTag: "OpenCV & InsightFace" },
      { step: "03", title: "Offline Queue", subtitle: "Local SQLite", description: "Punches are written to a local queue and survive network loss.", techTag: "SQLite" },
      { step: "04", title: "Cloud Sync & Payroll", subtitle: "Supabase", description: "A background worker syncs punches to the cloud and into the salary engine.", techTag: "Supabase & Salary Engine" }
    ],
    approach: [
      { phase: "Vision & Anti-Spoofing", description: "Selected face-matching and liveness models and designed the anti-spoofing flow.", duration: "Phase 1" },
      { phase: "Kiosk Application", description: "Built the touchscreen app, enrolment studio and presence dashboard.", duration: "Phase 2" },
      { phase: "Offline & Sync", description: "Implemented the offline SQLite queue and thread-safe cloud sync.", duration: "Phase 3" },
      { phase: "Payroll & Installer", description: "Integrated the salary engine and packaged a Windows installer.", duration: "Phase 4" }
    ],
    outcomes: [
      "Tamper-resistant attendance using face recognition with anti-spoofing",
      "Reliable offline-first capture that never loses a punch",
      "Attendance feeding directly into salary, fines and overtime",
      "Deployed as a standalone Windows kiosk with on-device enrolment"
    ],
    clientValueLongTerm: "The kiosk removes buddy-punching and manual registers, and because attendance flows straight into payroll, it saves administrative time every month.",
    faqs: [
      { question: "Can a photo or video fool the face recognition?", answer: "No. The terminal combines active challenges such as blink or head-turn with passive liveness detection, so printed photos and screen replays are rejected." },
      { question: "Does it work without internet?", answer: "Yes. It is offline-first: punches are stored locally in an SQLite queue and synced to the cloud automatically when the connection returns." },
      { question: "Does attendance connect to payroll?", answer: "Yes. An embedded salary engine applies late fines, overtime and incentive slabs, synchronized with the client's payroll suite." }
    ],
    technologies: ["Python", "PySide6", "OpenCV", "InsightFace", "MediaPipe", "SQLite", "Supabase"],
    testimonial: { quote: "", author: "", role: "", image: "", verified: false },
    gallery: [],
    seo: {
      metaTitle: "Attendance Kiosk | Face-Recognition Attendance System",
      metaDescription: "How TheUniPick built a face-recognition attendance kiosk with anti-spoofing, an offline-first queue and payroll sync, using Python, PySide6 and OpenCV.",
      secondaryKeywords: ["face recognition attendance system", "biometric attendance software India", "anti-spoofing attendance", "custom attendance kiosk", "attendance payroll software"]
    }
  },
  "billtrackr": {
    id: "billtrackr",
    title: "BillTrackr",
    client: "Bimavivad Pvt Ltd",
    industry: "Multi-Tenant PWA · Expense Management",
    role: "Full-Stack Web Application Development",
    timeline: "Delivered (v1.0.1)",
    overview: "BillTrackr is a mobile-first, multi-tenant expense-tracking PWA for field executives and owners. Workers capture receipts on their phone, owners approve and analyse expenses in real time, and a superadmin manages multiple companies, all built on Next.js with role-based access.",
    tagline: "A mobile-first, multi-tenant expense tracker with receipt capture and owner approvals.",
    heroImage: "/herosectionimage.png",
    stats: [
      { label: "Type", value: "Installable PWA", trend: "Next.js 15" },
      { label: "Roles", value: "3 Roles", trend: "Worker / Owner / Superadmin" },
      { label: "Receipts", value: "QR + Camera", trend: "Client-side compression" }
    ],
    aboutClient: "Field teams spend on the move, but owners usually only see those expenses at month-end accounting. The client wanted real-time visibility and approvals, with receipts captured right at the point of spend.",
    executiveSummary: "BillTrackr lets field workers add an expense and capture a receipt on their phone in seconds, with the image compressed on the device to save bandwidth. Owners review, approve or reject expenses with analytics, and a superadmin runs it across multiple companies, all behind role-based access.",
    challenge: {
      description: "Owners lacked real-time visibility into field spending, and high-resolution phone photos made receipt capture slow and storage-heavy.",
      painPoints: [
        "Expenses were only visible at month-end accounting",
        "Large phone photos overloaded bandwidth and storage",
        "Multiple companies needed isolated data under one system",
        "Owners needed to approve or reject expenses quickly"
      ]
    },
    challengesAndSolutions: [
      { challenge: "Owners had no visibility into field expenses until month-end", solution: "A real-time owner dashboard with approval controls and analytics", businessBenefit: "Spending is seen and approved as it happens" },
      { challenge: "High-resolution receipt photos were slow and storage-heavy", solution: "Client-side image compression and QR receipt decoding before upload", businessBenefit: "Fast capture on any phone with far lower storage cost" },
      { challenge: "Several companies needed to run under one system without data mixing", solution: "Multi-tenant architecture with a superadmin role and strict tenant isolation", businessBenefit: "One platform safely serves many companies" }
    ],
    keyHighlights: [
      { title: "Receipt Capture with Compression", description: "Add Bill and My Bills flows with on-device photo compression and QR receipt decoding that auto-reads GSTIN, date and total." },
      { title: "Owner Review Dashboard", description: "Interactive analytics with one-click approve or reject and email notifications." },
      { title: "Three-Role Access", description: "Worker, Owner and Superadmin roles with NextAuth-based role gating." },
      { title: "Installable PWA", description: "A mobile-first progressive web app that installs to the home screen." }
    ],
    architectureFlow: [
      { step: "01", title: "Worker Capture", subtitle: "Mobile PWA", description: "Field workers add expenses and capture receipts on their phone.", techTag: "Next.js PWA" },
      { step: "02", title: "Compression & Decode", subtitle: "Client-Side", description: "Images are compressed on-device and QR receipts decoded before upload.", techTag: "Client Processing" },
      { step: "03", title: "Role-Gated Backend", subtitle: "NextAuth + Drizzle", description: "Role-based access controls what each worker, owner and superadmin can see.", techTag: "NextAuth & Drizzle" },
      { step: "04", title: "Owner Analytics", subtitle: "Vercel Postgres & Blob", description: "Owners review, approve and analyse expenses with data stored in Vercel Postgres and Blob.", techTag: "Vercel Postgres & Blob" }
    ],
    approach: [
      { phase: "Role & Tenant Design", description: "Mapped worker, owner and superadmin roles and multi-tenant isolation.", duration: "Phase 1" },
      { phase: "Capture & Compression", description: "Built the receipt capture, on-device compression and QR decoding.", duration: "Phase 2" },
      { phase: "Owner Dashboard", description: "Built approvals, analytics and email notifications.", duration: "Phase 3" },
      { phase: "PWA & Delivery", description: "Packaged the installable PWA and shipped v1.0.1.", duration: "Phase 4" }
    ],
    outcomes: [
      "Real-time visibility and approval of field expenses",
      "Fast receipt capture with on-device compression and QR decoding",
      "Multi-tenant support for several companies under one system",
      "Installable mobile-first PWA with role-based access"
    ],
    clientValueLongTerm: "BillTrackr moves expense control from month-end to real time, cutting reconciliation effort and giving owners a live view of company spending.",
    faqs: [
      { question: "Can workers capture receipts on their phone?", answer: "Yes. Workers add an expense and capture the receipt on their phone, with the image compressed on-device and the QR auto-read for GSTIN, date and total." },
      { question: "Can one system serve multiple companies?", answer: "Yes. BillTrackr is multi-tenant with a superadmin role and strict data isolation, so several companies run under one platform." },
      { question: "Is it an app or a website?", answer: "It is an installable progressive web app, so it works in the browser and can be added to the phone home screen without an app store." }
    ],
    technologies: ["Next.js", "React", "NextAuth", "Drizzle ORM", "Vercel Postgres", "Vercel Blob", "TypeScript"],
    testimonial: { quote: "", author: "", role: "", image: "", verified: false },
    gallery: [],
    seo: {
      metaTitle: "BillTrackr Case Study | Multi-Tenant Expense Tracking PWA",
      metaDescription: "How TheUniPick built BillTrackr, a mobile-first multi-tenant expense-tracking PWA with receipt capture, QR decoding and owner approvals on Next.js.",
      secondaryKeywords: ["expense tracking app development", "multi-tenant PWA", "receipt capture app", "custom expense management software", "Next.js PWA development"]
    }
  },
  "reviewgini": {
    id: "reviewgini",
    title: "ReviewGini",
    client: "TheUniPick Studio (own product)",
    industry: "SaaS · Reputation & Reviews",
    role: "Founder, Full-Stack Product Development",
    timeline: "Live SaaS product",
    liveUrl: "https://reviewgini.in",
    overview: "ReviewGini is TheUniPick Studio's own Google-review growth SaaS for local businesses. It routes happy customers to public Google reviews while catching unhappy feedback privately first, with per-business pages, AI-assisted review wording and de-duplication.",
    tagline: "A Google-review growth SaaS that sends happy customers public and catches unhappy feedback privately.",
    heroImage: "/herosectionimage.png",
    stats: [
      { label: "Type", value: "SaaS Product", trend: "Own build" },
      { label: "Routing", value: "Smart", trend: "4-5 star vs 1-3 star" },
      { label: "Per-Business", value: "Dynamic Pages", trend: "/r/[slug]" }
    ],
    aboutClient: "Local businesses live and die by their Google rating, but most get few reviews and the occasional bad one lands in public. ReviewGini helps them collect more positive reviews while giving unhappy customers a private channel first.",
    executiveSummary: "ReviewGini gives each business its own review page where satisfied customers are guided to leave a public Google review in a couple of taps, while lower ratings are routed to a private feedback form. AI helps draft review wording, and a de-duplication layer keeps the flow clean.",
    challenge: {
      description: "Local businesses need more public reviews without inviting unhappy customers to post negatively in public, and the collection flow has to be effortless on mobile.",
      painPoints: [
        "Too few customers leave Google reviews",
        "Unhappy feedback lands in public instead of reaching the owner first",
        "Writing a review from scratch is friction for customers",
        "The flow has to work reliably across mobile browsers"
      ]
    },
    challengesAndSolutions: [
      { challenge: "Businesses struggled to collect enough positive public reviews", solution: "A tap-friendly review flow with per-business pages and one-click copy to Google", businessBenefit: "More public reviews with far less customer effort" },
      { challenge: "Negative feedback went straight to public reviews", solution: "Smart routing that sends 4-5 star experiences to Google and 1-3 star feedback to a private form", businessBenefit: "Owners hear and fix issues before they go public" },
      { challenge: "Writing a review from scratch was friction", solution: "AI-assisted review wording with a one-click copy, backed by de-duplication", businessBenefit: "Customers post quickly with genuine, varied wording" }
    ],
    keyHighlights: [
      { title: "Smart Sentiment Routing", description: "Happy customers are guided to public Google reviews, unhappy ones to a private feedback form." },
      { title: "Per-Business Review Pages", description: "Dynamic /r/[slug] pages with pre-loaded templates for each business." },
      { title: "AI Review Wording", description: "AI-assisted review drafting with one-click copy to reduce customer effort." },
      { title: "Reliable Mobile Redirects", description: "Dependable redirects to Google Maps and Reviews across mobile browsers." }
    ],
    architectureFlow: [
      { step: "01", title: "Customer Taps Link", subtitle: "Per-Business Page", description: "A customer opens the business's review page from a link or QR.", techTag: "Next.js" },
      { step: "02", title: "Sentiment Routing", subtitle: "Rating Flow", description: "High ratings route to Google, lower ratings to a private feedback form.", techTag: "Routing Logic" },
      { step: "03", title: "AI Wording & Copy", subtitle: "OpenAI", description: "AI drafts review wording with one-click copy and de-duplication.", techTag: "OpenAI" },
      { step: "04", title: "Data & Tracking", subtitle: "Supabase", description: "Business profiles, templates and usage are stored in Supabase.", techTag: "Supabase" }
    ],
    approach: [
      { phase: "Product & Flow Design", description: "Designed the review-collection flow and sentiment routing.", duration: "Phase 1" },
      { phase: "Per-Business Pages", description: "Built dynamic business pages and review templates.", duration: "Phase 2" },
      { phase: "AI & De-duplication", description: "Added AI review wording and a de-duplication layer.", duration: "Phase 3" },
      { phase: "Launch & Iteration", description: "Launched the SaaS and iterated on the mobile flow.", duration: "Ongoing" }
    ],
    outcomes: [
      "A working Google-review growth SaaS with per-business pages",
      "Smart routing that keeps unhappy feedback private first",
      "AI-assisted review wording with one-click copy",
      "Reliable mobile redirects to Google Maps and Reviews"
    ],
    clientValueLongTerm: "ReviewGini shows TheUniPick Studio building and running its own SaaS end to end, from product flow and AI integration to the operational side of onboarding businesses.",
    faqs: [
      { question: "How does ReviewGini keep bad reviews private?", answer: "It routes experiences by rating: happy customers are guided to leave a public Google review, while lower ratings are sent to a private feedback form so the owner can respond first." },
      { question: "Does it make leaving a review easier?", answer: "Yes. Each business gets its own page with AI-assisted review wording and one-click copy, so customers can post in a couple of taps." },
      { question: "Is ReviewGini a TheUniPick product?", answer: "Yes. ReviewGini is TheUniPick Studio's own SaaS product, which is why we understand the full product and operational side, not just the code." }
    ],
    technologies: ["Next.js", "React", "TypeScript", "Supabase", "OpenAI", "Tailwind"],
    testimonial: { quote: "", author: "", role: "", image: "", verified: false },
    gallery: [],
    seo: {
      metaTitle: "ReviewGini Case Study | Google Review Growth SaaS",
      metaDescription: "How TheUniPick built ReviewGini, a Google-review growth SaaS with smart sentiment routing, per-business pages and AI-assisted review wording.",
      secondaryKeywords: ["google review software", "review collection SaaS", "reputation management tool", "SaaS development India", "AI review generator"]
    }
  }
};


