export interface ServiceFeature {
  title: string;
  desc: string;
}

export interface ServiceFAQ {
  q: string;
  a: string;
}

export interface ServiceData {
  slug: string;
  title: string;
  tagline: string;
  color: string;
  description: string;
  features: ServiceFeature[];
  pricing: string;
  outcome: string;
  stack: string[];
  specs: Record<string, string>;
  faq: ServiceFAQ[];
  category: string;
  startingPrice: string;
  relatedCaseStudySlug?: string;
  relatedCaseStudyTitle?: string;
}

const servicesData: ServiceData[] = [
  {
    slug: 'web-development',
    title: 'Full-Stack Web Development',
    tagline: 'High-performance Next.js apps built to scale',
    color: '#6300e2',
    category: 'Web Development',
    description: 'Custom full-stack web applications engineered for speed, conversion, and top Google rankings. Led by Tarun Singh, we leverage Next.js 16, TypeScript, React 19, and Node.js to build enterprise-grade platforms with sub-100ms TTFB and 100 Core Web Vitals.',
    features: [
      { title: 'Next.js 16 & React 19', desc: 'Server components, edge rendering, dynamic caching, and instant SSR.' },
      { title: 'Full-Stack TypeScript & Node.js', desc: 'End-to-end type safety with Express, Nest.js, or serverless functions.' },
      { title: 'API & Microservice Design', desc: 'REST and GraphQL APIs with OAuth2, rate limiting, and webhook systems.' },
      { title: 'Tailwind CSS Design Systems', desc: 'Custom, accessible, and responsive component libraries with dark mode.' },
      { title: 'Scalable Database Architecture', desc: 'PostgreSQL, MongoDB, Supabase, and Prisma/Mongoose ORM integration.' },
      { title: 'Core Web Vitals Optimization', desc: 'Sub-100ms TTFB, 100 Lighthouse score, and zero layout shift.' }
    ],
    pricing: 'Landing page ₹10,000 · 5-page website ₹18,000 · Web apps from ₹1,25,000',
    startingPrice: '₹10,000',
    outcome: 'BlackArt Tattoo Studio went from 0 to #1 in Udaipur organic search results within 90 days of launch.',
    relatedCaseStudySlug: 'blackart-tattoo',
    relatedCaseStudyTitle: 'BlackArt Tattoo Studio Case Study',
    stack: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Tailwind', 'MongoDB', 'Supabase'],
    specs: { Latency: '< 150ms', Uptime: '99.99%', Security: 'Enterprise', Delivery: 'Edge CDN' },
    faq: [
      { q: 'How long does a full-stack project take?', a: 'A standard marketing website takes 7–14 days. A complex full-stack SaaS application takes 3–6 weeks depending on custom feature requirements.' },
      { q: 'Do you use templates or page builders?', a: 'Never. Every codebase is built from scratch with clean TypeScript & Next.js, custom-designed to match your brand and business goals.' },
      { q: 'What post-launch support is included?', a: 'Every project includes 30-60 days of complimentary post-launch support and bug fixes. Ongoing monthly maintenance retainers are also available.' }
    ]
  },
  {
    slug: 'shopify-development',
    title: 'Shopify & E-Commerce',
    tagline: 'Custom Shopify themes & headless stores built to convert',
    color: '#10b981',
    category: 'E-Commerce',
    description: 'High-converting Shopify storefronts, bespoke Liquid themes, and headless e-commerce builds for D2C brands. We optimize cart speed, checkout UX, Razorpay/Stripe payment gateway integration, and e-commerce SEO.',
    features: [
      { title: 'Custom Liquid Storefronts', desc: 'Bespoke Shopify themes built without bulky apps or bloated code.' },
      { title: 'WooCommerce & WordPress Builds', desc: 'Flexible WordPress e-commerce setups with custom product management.' },
      { title: 'Seamless Payment Gateways', desc: 'Razorpay, Stripe, UPI, Apple Pay, and Cash on Delivery integration.' },
      { title: 'Conversion Rate Optimization (CRO)', desc: 'A/B tested product pages, 1-click upsells, and cart recovery.' },
      { title: 'Catalog & Inventory Setup', desc: 'Import and configuration of up to 50 products with variants and media.' },
      { title: 'Klaviyo & Automated Email Flows', desc: 'Abandoned cart sequences, post-purchase follow-ups, and review flows.' }
    ],
    pricing: 'Starter store ₹30,000 · D2C growth store ₹60,000 · Custom store from ₹1,25,000',
    startingPrice: '₹30,000',
    outcome: 'Biryani Babu e-commerce store achieved a 240% lift in online orders within 30 days.',
    relatedCaseStudySlug: 'biryani-babu',
    relatedCaseStudyTitle: 'Biryani Babu E-Commerce Growth Case Study',
    stack: ['Shopify', 'Liquid', 'WooCommerce', 'WordPress', 'Razorpay', 'Stripe', 'Klaviyo'],
    specs: { Latency: '< 200ms', Uptime: '99.95%', Security: 'PCI Ready', Delivery: 'Global CDN' },
    faq: [
      { q: 'Can you migrate my existing store to Shopify?', a: 'Yes. We migrate products, customer accounts, and order history from WordPress, WooCommerce, Wix, or custom platforms with zero downtime and preserved SEO canonicals.' },
      { q: 'How do custom themes compare to free Shopify themes?', a: 'Custom themes load 2–3x faster, eliminate monthly app fees, and are tailored specifically for your brand conversion funnel.' },
      { q: 'Do you handle payment gateway approvals?', a: 'Yes, we assist in integrating Razorpay, Stripe, and UPI gateways for seamless checkout.' }
    ]
  },
  {
    slug: 'ai-automation',
    title: 'AI & Workflow Automation',
    tagline: 'Eliminate manual work with n8n, OpenAI & WhatsApp bots',
    color: '#8b5cf6',
    category: 'AI & Automation',
    description: 'Save 20+ hours every month through custom n8n workflows, Make.com pipelines, Zapier automations, and official WhatsApp Business API chatbots. We connect your CRM, email, forms, and database into automated operational engines.',
    features: [
      { title: 'n8n & Make Workflow Pipelines', desc: 'Self-hosted or cloud automation flows connecting 100+ business apps.' },
      { title: 'WhatsApp Business API Bots', desc: 'Automated lead qualification, order notifications, and instant support.' },
      { title: 'CRM & Database Synchronization', desc: 'Bi-directional sync between Notion, HubSpot, Airtable, and Google Sheets.' },
      { title: 'Custom OpenAI & LLM Assistants', desc: 'GPT-powered bots trained on your internal documentation and SOPs.' },
      { title: 'Lead Routing & Instant Alerts', desc: 'Instant Slack, Telegram, and SMS alerts when a high-value lead submits.' },
      { title: 'Post-Deployment Monitoring', desc: 'Real-time error logging and 2-week monitoring for 100% operational uptime.' }
    ],
    pricing: 'Lead routing ₹15,000 · AI chatbot ₹30,000 · WhatsApp bot + CRM ₹35,000',
    startingPrice: '₹15,000',
    outcome: 'Wavo Digital reduced client onboarding time by 80% using automated n8n workflows.',
    relatedCaseStudySlug: 'wavo-digital',
    relatedCaseStudyTitle: 'Wavo Digital Operations Automation Case Study',
    stack: ['n8n', 'Zapier', 'Make.com', 'OpenAI', 'Python', 'Node.js', 'WhatsApp API'],
    specs: { Response: '< 2s', Uptime: '99.9%', API: 'Private', Deploy: 'Hybrid' },
    faq: [
      { q: 'I am not technical. Can you still set up automation for me?', a: 'Yes. We handle 100% of the technical setup. You simply describe your repetitive business task, and we build the system that handles it automatically.' },
      { q: 'Why choose n8n over Zapier?', a: 'n8n provides enterprise security, zero per-task costs when self-hosted, and complete control over complex data transformations.' },
      { q: 'Can you automate WhatsApp messages for orders?', a: 'Yes, we use official Meta WhatsApp Business API integrations for transaction updates, booking confirmations, and support.' }
    ]
  },
  {
    slug: 'seo-services',
    title: 'SEO & Performance Engineering',
    tagline: 'Page 1 Google rankings & technical performance',
    color: '#f43f5e',
    category: 'SEO & Growth',
    description: 'Data-backed technical SEO, keyword strategy, schema markup, and Core Web Vitals optimization. Led by Senior Technical SEO Engineer Tarun Singh, we fix indexability issues, build internal linking graphs, and drive organic traffic.',
    features: [
      { title: 'Technical SEO Audit & Fixes', desc: 'Fix duplicate metadata, indexation blocks, broken canonicals, and sitemaps.' },
      { title: 'JSON-LD Schema Markup', desc: 'Person, LocalBusiness, Service, FAQPage, and Article schemas for rich snippets.' },
      { title: 'Commercial Keyword Targeting', desc: 'Research and content maps for high-intent search queries that drive revenue.' },
      { title: 'Core Web Vitals Optimization', desc: 'Fix LCP, CLS, and INP metrics for maximum Google ranking power.' },
      { title: 'Search Console & Analytics Management', desc: 'GSC setup, rank tracking, indexation fixes, and monthly ROI reports.' },
      { title: 'Internal Linking Architecture', desc: 'Optimize link equity flow to money pages and case studies.' }
    ],
    pricing: 'Google Business Profile ₹5,000 · SEO audit ₹7,500 · Local SEO ₹12,000/month',
    startingPrice: '₹5,000',
    outcome: 'Achieved 3x organic growth and #1 Google ranking for client brands within 90 days.',
    relatedCaseStudySlug: 'blackart-tattoo',
    relatedCaseStudyTitle: 'BlackArt Tattoo Organic Growth Case Study',
    stack: ['Ahrefs', 'GSC', 'Screaming Frog', 'Google Analytics', 'Schema.org', 'Lighthouse'],
    specs: { Results: '60-90 days', Coverage: 'Global', Reports: 'Monthly', Tools: 'Enterprise' },
    faq: [
      { q: 'How long before we see Google ranking results?', a: 'Technical SEO fixes and schema improvements usually reflect in Google Search Console within 3–6 weeks. Competitive keyword rankings compound over 60–90 days.' },
      { q: 'What is included in the technical SEO audit?', a: 'We crawl your entire website, audit metadata, canonicals, mobile readiness, site speed, schema markup, and internal links, then implement direct code fixes.' },
      { q: 'Do you guarantee #1 rankings?', a: 'No ethical SEO specialist guarantees specific #1 rankings, as Google algorithms evolve continuously. We guarantee technical correctness, high-intent targeting, and measurable organic growth.' }
    ]
  },
  {
    slug: 'cms-platforms',
    title: 'CMS & Custom Platforms',
    tagline: 'WordPress, LMS & headless CMS architectures',
    color: '#0ea5e9',
    category: 'CMS & Platforms',
    description: 'Custom WordPress blogs, headless CMS setups (Sanity, Strapi), learning management systems (LMS), and admin dashboards built for easy management and infinite scalability.',
    features: [
      { title: 'WordPress Custom Development', desc: 'Lightweight WordPress builds with zero bloat and security hardening.' },
      { title: 'Headless CMS Architecture', desc: 'Next.js connected to Sanity or Strapi for ultra-fast content delivery.' },
      { title: 'EdTech & LMS Platforms', desc: 'Course management, progress tracking, student portals, and Razorpay payments.' },
      { title: 'Zero-Downtime Migration', desc: 'Seamless migration from Wix, Squarespace, or old CMS to modern stacks.' },
      { title: 'Custom Business Dashboards', desc: 'Tailored admin panels and operational analytics for team workflows.' },
      { title: 'Multilingual & i18n Support', desc: 'Multi-language content systems with proper hreflang tags.' }
    ],
    pricing: 'WordPress site ₹25,000 · Growth CMS ₹45,000 · LMS / membership ₹75,000',
    startingPrice: '₹25,000',
    outcome: 'Alumnipp platform launched with full student portal, payments, and 1,000+ active users.',
    relatedCaseStudySlug: 'alumnipp',
    relatedCaseStudyTitle: 'Alumnipp Platform Case Study',
    stack: ['WordPress', 'Headless CMS', 'Strapi', 'Sanity', 'Next.js', 'Supabase', 'PostgreSQL'],
    specs: { Speed: '< 1s', CMS: 'Headless/WP', Security: 'Hardened', Scale: 'Unlimited' },
    faq: [
      { q: 'Can you migrate my existing website without losing SEO rankings?', a: 'Yes. We map every legacy URL, configure 301 redirects, maintain URL structures, and update sitemaps to preserve 100% of your SEO authority.' },
      { q: 'Is WordPress fast enough for good SEO?', a: 'When built custom without heavy page builder plugins, WordPress delivers sub-second load times and excellent SEO performance.' }
    ]
  },
  {
    slug: 'design-branding',
    title: 'UI/UX Design & Branding',
    tagline: 'Figma prototypes & brand systems that convert',
    color: '#f59e0b',
    category: 'Design & Branding',
    description: 'High-converting UI/UX design, interactive Figma prototypes, and complete brand identity systems. We turn vague product ideas into visual assets that impress visitors and drive sales.',
    features: [
      { title: 'UI/UX & Interactive Wireframing', desc: 'User-centered interface design for web apps, SaaS, and mobile.' },
      { title: 'Clickable Figma Prototyping', desc: 'Interactive prototypes to test user flows before writing code.' },
      { title: 'Brand Identity Systems', desc: 'Logos, color palettes, typography specs, and visual guidelines.' },
      { title: 'Landing Page Conversion Design', desc: 'Hero layouts and section flows engineered for maximum conversion.' },
      { title: 'Design Systems for Developers', desc: 'Component specs ready for pixel-perfect React & Tailwind implementation.' },
      { title: 'Marketing & Pitch Decks', desc: 'Visual assets for social proof, pitch presentations, and ads.' }
    ],
    pricing: 'Logo ₹3,000 (3 concepts, 2 revisions) · UI/UX design ₹2,000 per screen',
    startingPrice: '₹3,000',
    outcome: 'Dear Valentine SaaS brand redesign increased user engagement by 35%.',
    relatedCaseStudySlug: 'dear-valentine',
    relatedCaseStudyTitle: 'Dear Valentine SaaS Product Case Study',
    stack: ['Figma', 'Illustrator', 'Photoshop', 'Tailwind', 'Framing'],
    specs: { Tool: 'Figma', Revisions: '3 rounds', Delivery: '2-3 weeks', Format: 'Vector & Code' },
    faq: [
      { q: 'Do you provide design AND code?', a: 'Yes. We handle both Figma design and pixel-perfect Next.js implementation under one roof.' },
      { q: 'How many design revisions are included?', a: '3 rounds of design feedback and revisions are included in every design project package.' }
    ]
  },
  {
    slug: 'crm-development',
    title: 'Custom CRM Development',
    tagline: 'Tailor-made CRM systems engineered for your sales pipeline & client workflows',
    color: '#ec4899',
    category: 'Enterprise Systems',
    description: 'Custom CRM software designed to replace rigid off-the-shelf platforms with high-speed, tailored workflows. Built using Next.js 16, Node.js, and PostgreSQL by Tarun Singh, our CRM solutions provide automated lead scoring, pipeline management, WhatsApp integration, and granular analytics.',
    features: [
      { title: 'Custom Lead & Pipeline Tracking', desc: 'Visual kanban pipelines, stage gating, and multi-channel lead capture from web forms, WhatsApp, and meta ads.' },
      { title: 'Automated Follow-ups & Task Scheduling', desc: 'Trigger automated email and WhatsApp reminders for sales reps to ensure zero lead drop-offs.' },
      { title: 'Role-Based Access Control (RBAC)', desc: 'Granular permissions for admins, sales managers, and executives to keep client data secure.' },
      { title: 'Bi-directional Third-Party Integrations', desc: 'Seamless API connections with Razorpay, Stripe, Gmail, WhatsApp Business API, and Tally.' },
      { title: 'Custom Analytics & Conversion Dashboards', desc: 'Real-time sales tracking, agent performance metrics, and revenue forecasting views.' },
      { title: 'Secure Data Ownership & Self-Hosting', desc: 'Complete ownership of your customer data with options for self-hosting on AWS or VPS.' }
    ],
    pricing: 'Custom CRM / business portal ₹1,25,000 – ₹1,80,000 · Larger systems quoted after a call',
    startingPrice: '₹1,25,000',
    outcome: 'Streamlined lead management and improved sales conversion rates by 35% for B2B client teams.',
    relatedCaseStudySlug: 'wavo-digital',
    relatedCaseStudyTitle: 'Wavo Digital Operations Case Study',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Tailwind', 'n8n'],
    specs: { Security: 'RBAC Enforced', Database: 'PostgreSQL', API: 'REST & GraphQL', Audit: 'Full Logging' },
    faq: [
      { q: 'Why build a custom CRM instead of buying Salesforce or HubSpot?', a: 'Off-the-shelf CRMs charge expensive per-seat monthly fees and force you to adapt your business processes to their rigid structure. A custom CRM built by TheUniPick gives you 100% data ownership, zero recurring monthly per-user fees, and a UI tailored exactly to your sales workflow.' },
      { q: 'How long does custom CRM development take?', a: 'A core operational CRM MVP takes 3–5 weeks. Advanced enterprise CRMs with deep third-party integrations typically take 6–8 weeks.' },
      { q: 'Can the custom CRM integrate with WhatsApp Business API?', a: 'Yes. We natively integrate Meta WhatsApp Business API so your sales reps can send automated messages, view chat histories, and update deal stages directly inside the CRM.' },
      { q: 'Is our customer data secure on a custom CRM?', a: 'Absoluely. We implement strict Role-Based Access Control (RBAC), end-to-end SSL encryption, environment secret isolation, and database backup routines.' },
      { q: 'What happens as our sales team grows?', a: 'Because we build on scalable Next.js and PostgreSQL architecture, your CRM can scale from 5 users to thousands of team members without performance degradation or added software licensing fees.' }
    ]
  },
  {
    slug: 'payroll-system',
    title: 'Payroll & HR Management Systems',
    tagline: 'Automated, tax-compliant payroll software tailored for Indian & global businesses',
    color: '#06b6d4',
    category: 'Enterprise Systems',
    description: 'Custom payroll and HR management software built for precision, automated salary calculation, tax compliance, and seamless attendance tracking. Engineered with Next.js, Node.js, and secure encrypted databases.',
    features: [
      { title: 'Automated Salary & Tax Computation', desc: 'Precision engines for PF, ESI, Professional Tax, TDS, bonuses, and reimbursement management.' },
      { title: 'Attendance & Leave Tracking Portal', desc: 'Employee self-service portals for leave requests, attendance marking, and payslip downloads.' },
      { title: 'One-Click Direct Bank Transfer Exports', desc: 'Generate bank-formatted payout files for seamless monthly salary processing.' },
      { title: 'Encrypted Payslip Generation & Distribution', desc: 'Automated PDF payslip generation emailed directly to employees with password protection.' },
      { title: 'Tally & Accounting Software Sync', desc: 'Export payroll data into Tally, Zoho Books, or QuickBooks compatible XML/CSV formats.' },
      { title: 'Audit Trail & Financial Security', desc: 'Tamper-proof financial logs and AES-256 encryption for sensitive employee compensation data.' }
    ],
    pricing: 'Payroll / HR portal ₹1,25,000 – ₹1,80,000 · Larger systems quoted after a call',
    startingPrice: '₹1,25,000',
    outcome: 'Eliminated manual Excel errors and reduced monthly payroll calculation time from 3 days to 15 minutes.',
    relatedCaseStudySlug: 'alumnipp',
    relatedCaseStudyTitle: 'Alumnipp Platform Case Study',
    stack: ['Next.js', 'React', 'Node.js', 'PostgreSQL', 'Tailwind', 'Redis', 'Docker'],
    specs: { Compliance: 'India Tax & PF Ready', Security: 'AES-256 Encrypted', Precision: 'Decimal Financial Math', Export: 'Tally / Excel' },
    faq: [
      { q: 'How does custom payroll software handle statutory compliance in India?', a: 'Our custom payroll engines auto-calculate Provident Fund (PF), Employee State Insurance (ESI), Professional Tax (PT), and Tax Deducted at Source (TDS) based on current government slabs, ensuring 100% tax compliance.' },
      { q: 'Can employees view and download their own payslips?', a: 'Yes. We include a dedicated employee self-service portal where staff can view salary structures, request leaves, and download monthly password-protected PDF payslips.' },
      { q: 'Can the payroll system export data to Tally or Zoho Books?', a: 'Yes. We provide automated exports formatted specifically for Tally Prime, Zoho Books, or QuickBooks to streamline your accounting workflows.' },
      { q: 'Is employee salary data encrypted and secure?', a: 'Yes. Salary structures, bank account details, and PAN/Aadhaar information are stored using AES-256 encryption with restricted role-based database access.' },
      { q: 'Can custom payroll handle contractor payments and freelancers?', a: 'Yes. Our systems support dual payment workflows for full-time salaried staff (TDS u/s 192) and independent contractors/freelancers (TDS u/s 194J/194C).' }
    ]
  },
  {
    slug: 'mvp-development',
    title: 'MVP Development for Startups',
    tagline: 'Launch-ready MVPs in weeks, built to demo, raise and scale',
    color: '#7c3aed',
    category: 'Product & MVP',
    description: 'Custom MVPs for startups across web, mobile and desktop. Led by Tarun Singh, TheUniPick Studio takes an idea to a working, demoable product with authentication, roles, billing, dashboards and real third-party integrations, built on Next.js, React, Node.js and React Native, so founders can put it in front of users and investors fast.',
    features: [
      { title: 'Rapid Scoping & Architecture', desc: 'Turn your idea into a tight v1 scope, data model, and build plan in days, not weeks.' },
      { title: 'Core Product Build', desc: 'The features that prove your value, built clean so they scale beyond the MVP.' },
      { title: 'Auth, Roles & Billing', desc: 'Secure sign-in, role-based access, and Razorpay / Stripe subscriptions or one-time payments.' },
      { title: 'Admin Dashboard & Analytics', desc: 'An operations panel and usage analytics so you can run and measure the product from day one.' },
      { title: 'Third-Party Integrations', desc: 'Payments, email/SMS, maps, AI and the APIs your product needs to feel complete.' },
      { title: 'Deploy & Full Handover', desc: 'Shipped to production on your own accounts, with code, docs and credentials handed over.' }
    ],
    pricing: 'Startup MVP from ₹2,75,000 · phased milestones (40 / 40 / 20)',
    startingPrice: '₹2,75,000',
    outcome: 'Built production MVPs spanning web, desktop and mobile, including a claims-management workstation, a multi-tenant expense tracker, and a vehicle-safety platform.',
    stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'React Native', 'PostgreSQL', 'Supabase'],
    specs: { Timeline: '3-6 weeks', Platforms: 'Web / Mobile / Desktop', Billing: 'Razorpay / Stripe', Handover: 'Full code + accounts' },
    faq: [
      { q: 'How fast can you ship an MVP?', a: 'A focused MVP typically ships in 3-6 weeks, depending on the number of core flows and integrations. We scope a tight v1 first so you launch quickly and add the rest later.' },
      { q: 'Will the MVP scale, or will we have to rebuild it?', a: 'We build on production-grade foundations (Next.js, TypeScript, PostgreSQL), so the MVP grows into the full product instead of being thrown away after funding.' },
      { q: 'Do I own the code and accounts?', a: 'Yes. All code, hosting, domain and third-party accounts are created in your name and handed over fully on completion.' },
      { q: 'Can you build web and mobile together?', a: 'Yes. We build web apps with Next.js and cross-platform mobile apps with React Native, often sharing one backend API.' }
    ]
  },
  {
    slug: 'custom-software-development',
    title: 'Custom Software Development',
    tagline: 'Business software built around your workflow, not the other way round',
    color: '#4f46e5',
    category: 'Enterprise Systems',
    description: 'Bespoke desktop and web software for operations that off-the-shelf tools cannot handle: case management, payments and mandates, attendance and payroll, internal portals and dashboards. Built by Tarun Singh with Next.js, Node.js, Electron and PostgreSQL, with AI, OCR and automation added where they genuinely save time.',
    features: [
      { title: 'Desktop & Web Applications', desc: 'Electron desktop tools and Next.js web apps tailored to how your team actually works.' },
      { title: 'Workflow & Pipeline Engines', desc: 'Stage-based pipelines, approvals, role gating and audit logs for real business processes.' },
      { title: 'Payments & Compliance', desc: 'Razorpay / NPCI e-mandates, GST invoicing, OTP flows and encrypted financial data.' },
      { title: 'AI & OCR Where It Helps', desc: 'Document OCR, AI drafting and assistants integrated into the workflow, not bolted on.' },
      { title: 'Secure Data Ownership', desc: 'Role-based access, encryption and the option to self-host, so your data stays yours.' },
      { title: 'Integrations & Reporting', desc: 'Connect to your existing tools and generate the reports your business runs on.' }
    ],
    pricing: 'Custom software / internal tools from ₹1,25,000 · larger systems quoted after a call',
    startingPrice: '₹1,25,000',
    outcome: 'Delivered custom desktop and web software including an AI-assisted case-management platform, an e-NACH recurring-mandate dashboard, and a biometric attendance and payroll system.',
    stack: ['Electron', 'Next.js', 'React', 'Node.js', 'PostgreSQL', 'Supabase', 'Python'],
    specs: { Delivery: '3-8 weeks', Platforms: 'Desktop / Web', Security: 'RBAC + encryption', Hosting: 'Cloud or self-host' },
    faq: [
      { q: 'Why build custom software instead of using a SaaS tool?', a: 'When your process does not fit an off-the-shelf tool, custom software removes per-seat fees, gives you full data ownership, and matches your exact workflow, which usually pays back quickly in saved time.' },
      { q: 'Can you integrate with the tools we already use?', a: 'Yes. We integrate payment gateways, WhatsApp/SMS, accounting tools, and internal APIs so the software fits into your existing stack.' },
      { q: 'Can it run on our own servers?', a: 'Yes. We can deploy to your cloud or on-premise with role-based access and encrypted storage for sensitive data.' }
    ]
  },
  {
    slug: 'saas-development',
    title: 'SaaS Development',
    tagline: 'Multi-tenant SaaS products, from v1 to scale',
    color: '#0d9488',
    category: 'Product & MVP',
    description: 'Multi-tenant SaaS products with subscriptions, role-based access, dashboards and analytics, built to onboard customers and grow. TheUniPick Studio has built and operates its own live SaaS products, so you get a partner who has shipped and run SaaS, not just built one once.',
    features: [
      { title: 'Multi-Tenant Architecture', desc: 'Secure tenant isolation, per-account data and configuration built in from day one.' },
      { title: 'Subscriptions & Billing', desc: 'Plans, trials, metering and recurring billing via Razorpay / Stripe.' },
      { title: 'Auth, Roles & Teams', desc: 'Sign-up, SSO-ready auth, team accounts and granular role-based permissions.' },
      { title: 'Dashboards & Analytics', desc: 'Customer-facing dashboards and internal analytics to track usage and growth.' },
      { title: 'Onboarding & Self-Serve', desc: 'Self-serve sign-up, onboarding flows and in-app guidance to convert users.' },
      { title: 'Scalable Cloud Backend', desc: 'APIs, queues and a database layer that holds up as your customer base grows.' }
    ],
    pricing: 'SaaS v1 from ₹6,00,000 · or start MVP-first from ₹2,75,000',
    startingPrice: '₹2,75,000',
    outcome: 'Built and operate live SaaS products, including a Google-review growth platform and a partner shared-moments app that reached users across 70+ countries organically.',
    stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Supabase', 'PostgreSQL', 'OpenAI'],
    specs: { Model: 'Multi-tenant', Billing: 'Subscriptions', Delivery: 'MVP 3-6 wks / v1 phased', Scale: 'Cloud-native' },
    faq: [
      { q: 'Should we start with an MVP or a full SaaS v1?', a: 'Most startups start MVP-first to validate with real users, then expand to the full multi-tenant v1. We can do either, and the MVP is built so it grows into v1.' },
      { q: 'Do you handle subscription billing?', a: 'Yes. We implement plans, trials, upgrades and recurring billing with Razorpay or Stripe, including webhooks and invoice handling.' },
      { q: 'Have you actually run a SaaS, not just built one?', a: 'Yes. We build and operate our own live SaaS products, so we understand onboarding, retention and the operational side, not only the code.' }
    ]
  },
  {
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    tagline: 'Cross-platform Android & iOS apps with React Native',
    color: '#db2777',
    category: 'Mobile',
    description: 'Cross-platform mobile apps for Android and iOS built with React Native and Expo: one codebase, both stores. Authentication, payments, maps, notifications, QR and a solid backend API, delivered to the Play Store and App Store.',
    features: [
      { title: 'One Codebase, Both Stores', desc: 'React Native / Expo apps that ship to Android and iOS from a single codebase.' },
      { title: 'Auth, Payments & Profiles', desc: 'Secure sign-in, in-app payments, and user profiles wired to your backend.' },
      { title: 'Maps, QR & Notifications', desc: 'Location features, QR scanning and push notifications for real-world workflows.' },
      { title: 'Backend & APIs', desc: 'A dedicated API, database and real-time services powering the app.' },
      { title: 'Offline & Sync', desc: 'Offline-first behaviour with reliable background sync where your users need it.' },
      { title: 'Store Submission & Handover', desc: 'Build, submit and hand over the app on your own Play and App Store accounts.' }
    ],
    pricing: 'Cross-platform mobile app from ₹2,75,000 · phased milestones',
    startingPrice: '₹2,75,000',
    outcome: 'Built cross-platform mobile apps including a vehicle-safety platform with QR-based emergency calling, masked telephony and traffic-challan payments.',
    stack: ['React Native', 'Expo', 'TypeScript', 'Node.js', 'Fastify', 'PostgreSQL', 'Redis'],
    specs: { Platforms: 'Android + iOS', Framework: 'React Native / Expo', Delivery: 'Phased, 4-8 wks+', Stores: 'Play + App Store' },
    faq: [
      { q: 'Do you build separate apps for Android and iOS?', a: 'No, we use React Native so one codebase serves both Android and iOS, which is faster to build and cheaper to maintain while still feeling native.' },
      { q: 'Can the app use payments, maps and notifications?', a: 'Yes. We integrate in-app payments, maps and location, push notifications, QR scanning and other native capabilities as your app needs them.' },
      { q: 'Will you publish it to the stores for us?', a: 'Yes. We handle the build and store submission, and the app is published on your own Google Play and Apple App Store accounts.' }
    ]
  }
];

export function getServiceBySlug(slug: string): ServiceData | undefined {
  return servicesData.find(s => s.slug === slug);
}

export function getAllServices(): ServiceData[] {
  return servicesData;
}

export function getAllServiceSlugs(): string[] {
  return servicesData.map(s => s.slug);
}

export default servicesData;
