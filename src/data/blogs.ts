export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  /** Optional shorter title for the <title> tag; the H1 still uses `title`. */
  metaTitle?: string;
  topic: string;
  hook: string;
  fullScript: string;
  description: string;
  primaryKeyword: string;
  relatedKeywords: string[];
  tags: string[];
  category: string;
  date: string;
  readTime: string;
  color: string;
}

const blogs: BlogPost[] = [
  {
    id: 1,
    slug: 'how-much-does-shopify-website-cost-india-2026',
    metaTitle: 'Shopify Website Cost in India: 2026 Price Guide',
    title: 'How Much Does a Shopify Website Cost in India? (2026 Price Guide)',
    topic: 'Shopify Website Cost & Pricing Breakdown in India (2026)',
    primaryKeyword: 'how much does Shopify website cost India',
    relatedKeywords: ['Shopify developer cost India', 'Shopify website price India', 'custom Shopify theme pricing', 'Shopify agency vs freelancer cost', 'e-commerce development cost India'],
    hook: "Planning to launch an e-commerce store in India? Whether you are a D2C brand or an established retail business, understanding real Shopify development costs will save you lakhs in hidden fees. Here is a transparent breakdown of Shopify pricing in 2026.",
    fullScript: `[INTRODUCTION]

Launching a Shopify store in India is one of the fastest ways to start selling online. But pricing varies wildlyfrom ₹15,000 for a basic setup to ₹2,50,000+ for a custom headless build. In this guide, we break down exact cost buckets so you can plan your e-commerce budget effectively.

[CORE CONCEPTS]

Shopify costs fall into three main buckets:
1. Shopify Subscription & Domain: Basic Shopify plan ($25–$39/mo) or Shopify Plus for high-volume enterprise brands.
2. Development & Customization: Standard Liquid theme setup vs. custom Liquid theme development vs. Headless Next.js storefronts.
3. Payment Gateway & Third-Party Apps: Razorpay/Stripe transaction fees plus essential apps for reviews, WhatsApp notifications, and email marketing.

[REAL-LIFE EXAMPLES]

Consider Biryani Babu, an online e-commerce platform built by TheUniPick. By avoiding bloated paid apps and building a lean, custom-optimized Shopify storefront, they achieved a 240% order boost and sub-2-second load times while saving over ₹40,000/year in unnecessary app subscriptions.

[ACTIONABLE STEPS]

Here is your Shopify budgeting checklist:
Step 1: Define your feature scope. Do you need custom product configurators or multi-currency pricing?
Step 2: Choose between a freelancer vs agency. Freelancers like Tarun Singh offer direct lead-engineer execution for ₹30,000–₹60,000 (custom-designed stores from ₹1,25,000), while agencies often charge ₹2,000,000+ with high account management overhead.
Step 3: Factor in payment gateway setup (Razorpay/Stripe/UPI) and automated WhatsApp order alerts using n8n or official WhatsApp APIs.

[ENGAGEMENT & SUMMARY]

Are you planning to build a new Shopify store or overhaul an existing one? Contact Tarun Singh at TheUniPick for a custom scope & instant estimate. Summary: A professional Shopify store in India ranges from ₹35,000 to ₹80,000 for custom buildsfocus on speed, checkout UX, and zero app bloat.`,
    description: "Discover real Shopify development costs in India for 2026. Detailed price breakdown for custom Liquid themes, payment gateways, and freelancer vs agency pricing.",
    tags: ['Shopify Pricing India', 'E-Commerce Costs', 'Shopify Development', 'D2C Growth', 'Web Development Pricing'],
    category: 'E-COMMERCE',
    date: 'May 04, 2026',
    readTime: '6 min read',
    color: '#10b981'
  },
  {
    id: 2,
    slug: 'agency-vs-freelance-developer-for-startups',
    metaTitle: 'Agency vs Freelance Developer: Which Is Better for Startups?',
    title: 'Agency vs. Freelance Developer: Which is Better for Your Startup in 2026?',
    topic: 'Hiring Strategy: Digital Agency vs. Freelance Developer for Startups',
    primaryKeyword: 'agency vs freelancer for startups',
    relatedKeywords: ['hire freelance developer India', 'agency vs freelance developer', 'startup development partner', 'hiring Next.js freelancer', 'software dev cost comparison'],
    hook: "Should your startup hire a full-service agency or an experienced freelance developer? Picking the wrong model can lead to thousands of dollars in wasted budget or months of stalled development. Let's compare speed, cost, and accountability.",
    fullScript: `[INTRODUCTION]

When founders prepare to build a web application, SaaS product, or e-commerce store, they face a critical decision: pay an agency $20,000+ or hire a senior freelance full-stack developer. In 2026, the landscape has shifted, and lean lead-freelancer studio models are outperforming traditional agencies.

[CORE CONCEPTS]

Let's compare both models:
1. Traditional Agencies: Provide multi-person teams (PM, Designer, Dev, QA, Account Manager). Great for massive corporations, but high communication overhead, slow iteration speed, and high markups (paying for agency office space & account managers).
2. Senior Freelance Developer / Studio: Direct 1-on-1 access to the principal engineer (like Tarun Singh). You get lead-engineer code quality, instant WhatsApp/Slack communication, and 50–70% lower costs. When specialist design or copywriting is required, senior freelancers pull from their vetted partner network.

[REAL-LIFE EXAMPLES]

A SaaS startup client approached us after spending 4 months and $15,000 with a mid-sized agency that delivered a non-functional prototype. By working directly with Tarun Singh at TheUniPick, we refactored the codebase to Next.js in 4 weeks, launched to production, and achieved a 100 PageSpeed score.

[ACTIONABLE STEPS]

How to decide for your business:
Step 1: If your budget is under $5,000–$10,000 (₹50K–₹750K), hire a senior full-stack freelancer who takes full architectural ownership.
Step 2: Require proof of workdemand live production URLs, GitHub repos, and client testimonials.
Step 3: Ensure your developer understands business ROI, technical SEO, and conversion optimization, not just raw syntax.

[ENGAGEMENT & SUMMARY]

Looking to hire a lead developer for your next product build? Visit our /hire page or book a direct scoping call with Tarun Singh. Summary: For agile startups wanting maximum ROI and direct developer accountability, hiring a senior freelance engineer beats agency bloat every time.`,
    description: "Comparing traditional software agencies vs senior freelance full-stack developers for startups in 2026. Speed, cost, accountability, and technical SEO impact analyzed.",
    tags: ['Freelancer vs Agency', 'Startup Hiring', 'Full-Stack Developer', 'Tech Lead', 'Web Development Strategy'],
    category: 'STRATEGY',
    date: 'April 28, 2026',
    readTime: '7 min read',
    color: '#6300e2'
  },
  {
    id: 3,
    slug: 'full-spectrum-engineering-beats-patchwork-vendors',
    title: 'Stop Hiring Patchwork Devs! The Full-Spectrum Advantage',
    topic: 'Why Full-Spectrum Engineering Beats Patchwork Vendors',
    primaryKeyword: 'Full-Spectrum Engineering',
    relatedKeywords: ['tech stack consolidation', 'software agency vs freelancers', 'unified development studio', 'hiring software developers'],
    hook: "Are you managing a frontend dev, a backend dev, an SEO consultant, and an AI guy, but still missing your launch deadlines? The 'patchwork vendor' model is quietly bleeding your budget. Today, I'll show you why Full-Spectrum Engineering is the only way to scale in 2026.",
    fullScript: `[INTRODUCTION]

Welcome back. If you're a founder or CTO, you've probably felt the pain of vendor sprawl. You hire specialists for every tiny piece of your stack, but coordinating them becomes a full-time job. In 2026, the most successful tech companies are ditching patchwork vendors for a unified, full-spectrum approach.

[CORE CONCEPTS]

What is Full-Spectrum Engineering? It goes beyond 'full-stack.' A full-stack dev knows frontend and backend. A full-spectrum team understands the entire business outcome: how the backend data model impacts the frontend performance, which in turn dictates the technical SEO, which drives the conversion rate. When you have a unified team, the architecture is designed for ROI from day one.

[REAL-LIFE EXAMPLES]

Let's look at a real scenario. We recently audited a SaaS company that spent 6 months trying to get their React frontend to talk to a legacy backend, while their SEO agency complained about site speed. By consolidating to a full-spectrum team, we rebuilt the architecture in Next.js and increased their organic traffic by 340% in just 3 months, simply because the developers and the SEO strategy were finally aligned.

[ACTIONABLE STEPS]

How do you fix this? Step 1: Audit your vendor list. Are you paying for communication overhead? Step 2: Look for 'Outcome-Driven' partners. Stop buying deliverables like 'a React component' and start buying outcomes like 'sub-second load times.' Step 3: Consolidate your strategy into a single, cohesive technical roadmap.

[ENGAGEMENT & SUMMARY]

Are you struggling with vendor management right now? Let me know in the comments. If you want to build faster and leaner, hit subscribe. Summary: Stop buying fragmented skills; invest in unified, full-spectrum engineering that drives actual business revenue.`,
    description: "Are you wasting time and money managing multiple freelance developers and agencies? Learn why Full-Spectrum Engineering is the ultimate solution for SaaS and tech startups in 2026.",
    tags: ['Full-Spectrum Engineering', 'Tech Agency', 'Software Development', 'CTO Advice', 'Startup Growth', 'Vendor Management', 'Tech Stack', 'Web Development'],
    category: 'STRATEGY',
    date: 'April 22, 2026',
    readTime: '8 min read',
    color: '#8b5cf6'
  },
  {
    id: 4,
    slug: 'nodejs-vs-spring-boot-backend-2026',
    title: 'Node.js vs. Spring Boot: The Ultimate 2026 Backend Showdown',
    topic: 'Node.js vs. Spring Boot: Choosing Your Backend for 2026',
    primaryKeyword: 'Node.js vs Spring Boot 2026',
    relatedKeywords: ['Node.js performance', 'Spring Boot enterprise', 'backend architecture 2026', 'Node.js vs Java', 'choosing a backend framework'],
    hook: "Choosing the right backend in 2026 can make or break your startup's velocity. Go with Node.js and you might struggle with heavy compute; pick Spring Boot and your iterations might crawl to a halt. Let's settle this debate once and for all.",
    fullScript: `[INTRODUCTION]

Welcome back! If you're architecting a new platform today, you're likely choosing between the speed of Node.js and the robust enterprise power of Java's Spring Boot. Let's break down which one you actually need to drive business results.

[CORE CONCEPTS]

Let's talk architecture. Node.js thrives on an event-driven, non-blocking I/O model. It's fantastic for highly concurrent applications like real-time dashboards or SaaS platforms. Spring Boot gives you strict typing, multi-threading, and an incredibly mature ecosystem for complex, domain-driven design.

[REAL-LIFE EXAMPLES]

Consider Netflix and LinkedIn. They use Node.js heavily for their API gateways because it handles massive concurrent connections effortlessly. But look at complex fintech backendsthey overwhelmingly trust Spring Boot because when complex financial math is on the line, Java's strictness pays dividends.

[ACTIONABLE STEPS]

So what should you choose? Step 1: Analyze your team. If you have full-stack React or Next.js developers, the context-switching cost with Node.js is zero. Step 2: Analyze your workload. Heavy CPU processing? Go Spring Boot. High I/O? Go Node.js. Step 3: Deployment. Node.js is incredibly lightweight for modern serverless setups. But here's the twist... you don't always have to choose just one. Many elite architectures use Node.js for the user-facing API and Spring Boot for core transaction microservices.

[ENGAGEMENT & SUMMARY]

Which backend are you betting on for your next project? Let me know in the comments. Hit subscribe for more architecture deep dives. In summary: Node.js for developer velocity; Spring Boot for heavy enterprise compute.`,
    description: "Node.js vs Spring Boot 2026: Which backend framework should you choose? We compare performance, developer velocity, and enterprise capabilities.",
    tags: ['Node.js vs Spring Boot', 'Backend Architecture', 'Node.js Performance', 'Java Spring Boot', 'System Design', 'Web Development', 'Tech Stack'],
    category: 'ENGINEERING',
    date: 'April 18, 2026',
    readTime: '12 min read',
    color: '#10b981'
  },
  {
    id: 5,
    slug: 'pragmatic-llm-integration-saas',
    metaTitle: 'LLM Integration for SaaS: Do This Instead of a Chatbot',
    title: "Stop Building AI Chatbots! Do This Instead (LLM SaaS Integration)",
    topic: 'How to Pragmatically Integrate LLMs into Your SaaS Product',
    primaryKeyword: 'LLM integration SaaS',
    relatedKeywords: ['SaaS AI integration', 'LLM architecture', 'adding AI to SaaS', 'practical AI implementation', 'RAG for SaaS'],
    hook: "Every SaaS founder right now is slapping a ChatGPT clone into their app and calling it 'AI-powered.' But here's the truth: your users don't want another chat box. They want their problems solved faster.",
    fullScript: `[INTRODUCTION]

Hey everyone. If you're building a SaaS in 2026, you've felt the pressure to add AI. But if your first instinct is to add a floating chat widget... stop. That's a gimmick. In this video, we'll cover the elite way to do LLM integration for SaaS that actually drives user retention.

[CORE CONCEPTS]

The biggest mistake is exposing the raw LLM to the user. Instead, use AI 'under the hood'. Think of LLMs as powerful data processors. We do this through RAGRetrieval-Augmented Generation. Your app pulls specific data from your database, feeds it to the LLM behind the scenes, and generates a deterministic, useful output.

[REAL-LIFE EXAMPLES]

Imagine a project management SaaS. Instead of asking a bot 'what should I do today?', the SaaS automatically summarizes the 50 comments left on a task overnight and generates a 3-bullet point action list. The user didn't have to prompt anything. The AI just did the heavy lifting, delivering pure value.

[ACTIONABLE STEPS]

How do you build this? Step 1: Identify your app's highest-friction workflow. Step 2: Set up a vector database like Pinecone. Step 3: Create an automated pipeline that sends structured prompts to your LLM containing the user's context. Step 4: Display the result natively in your UI. But here's the twist... always have a fallback mechanism and let the user edit the AI-generated content to build trust.

[ENGAGEMENT & SUMMARY]

How are you currently using AI in your apps? Let me know in the comments below. If you found this helpful, hit subscribe. Summary: hide the prompt, use RAG for context, and integrate the output directly into your native UI.`,
    description: "Struggling with LLM integration for your SaaS product? Learn how to use Retrieval-Augmented Generation (RAG) to build AI features that actually save your users time.",
    tags: ['LLM integration SaaS', 'SaaS AI', 'LLM architecture', 'RAG for SaaS', 'Software Engineering', 'AI Startups', 'OpenAI API'],
    category: 'AI & ML',
    date: 'April 12, 2026',
    readTime: '10 min read',
    color: '#8b5cf6'
  },
  {
    id: 6,
    slug: 'core-web-vitals-nextjs-optimization',
    title: 'Get a Perfect 100 on PageSpeed: Next.js Core Web Vitals',
    topic: 'Optimizing Core Web Vitals in Next.js 16',
    primaryKeyword: 'Core Web Vitals Next.js 16',
    relatedKeywords: ['Next.js performance optimization', 'Sub-second LCP Next.js', 'Next.js SEO', 'Improve INP Next.js', 'Next.js speed'],
    hook: "Did you know that a 1-second delay in page load time can drop your conversions by up to 20%? If you're using Next.js, there is zero excuse for a slow site. Here's exactly how to optimize your Core Web Vitals.",
    fullScript: `[INTRODUCTION]

Hey everyone. Google's Core Web Vitals are no longer just a suggestionthey are the ultimate technical SEO ranking factor. A beautiful site that fails its Web Vitals will get outranked every time. Let's dive into how to master performance in Next.js 16.

[CORE CONCEPTS]

There are three main metrics you must care about. LCP (Largest Contentful Paint) measures loading performance. CLS (Cumulative Layout Shift) measures visual stability. And INP (Interaction to Next Paint) measures responsiveness. To win at SEO, you need to score in the 'Good' range for all three.

[REAL-LIFE EXAMPLES]

We audited a SaaS client whose hero image was destroying their LCP score, keeping them off page one of Google. By implementing the Next.js Image component with correct priority loading and formatting, their LCP dropped from 4.2 seconds to 0.8 seconds. Within a month, their organic traffic skyrocketed.

[ACTIONABLE STEPS]

Here is your performance checklist. Step 1: Use next/image and add the priority prop to your LCP element (usually the hero image). Step 2: Eliminate CLS by explicitly defining width and height for all media. Step 3: Use dynamic imports for heavy, below-the-fold components so they don't block the initial render. Step 4: Leverage Next.js App Router caching to serve static pages at the edge.

[ENGAGEMENT & SUMMARY]

What is your current Google PageSpeed score? Be honest in the comments! If you found these performance tips valuable, hit that subscribe button. Summary: Optimize your media, strictly control layout shifts, and lazy-load non-critical components to dominate Core Web Vitals.`,
    description: "Learn how to achieve a perfect Google PageSpeed score by optimizing Core Web Vitals in Next.js. Actionable techniques to boost your technical SEO and conversion rates.",
    tags: ['Core Web Vitals', 'Next.js 16', 'Web Performance', 'Technical SEO', 'PageSpeed Insights', 'Next.js Optimization', 'Frontend Development'],
    category: 'PERFORMANCE',
    date: 'March 28, 2026',
    readTime: '15 min read',
    color: '#14b8a6'
  },
  {
    id: 7,
    slug: 'row-filter-is-not-the-field-filter',
    title: 'The Row Filter Is Not the Field Filter',
    topic: 'Three Postgres access-control bugs that pass code review, each shown failing and then fixed',
    primaryKeyword: 'postgres row level security column grants',
    relatedKeywords: ['column level grants PostgreSQL', 'row level security column access', 'Supabase anon role exposure', 'has_column_privilege audit query', 'PostgREST column permissions'],
    hook: "Three access-control bugs that pass code review, pass QA, and hand the wrong columns to the wrong people. All three are mistakes I have made. Here is each one failing on a live Postgres, and the two words that fix it.",
    fullScript: `[THE SETUP]

Take the stack a lot of small teams now reach for: Postgres, an auto-generated REST or GraphQL layer on top of it, and the browser talking to that layer directly with a publishable key. Supabase, PostgREST, Hasura, the shape is the same. There is no middle tier writing SELECT statements, so the database itself is the only thing deciding who sees what.

Row level security is how you tell it. You write a policy per table, you test it, the policies are correct. Mine were correct. That is exactly why these three bugs survive: the reviewer reads the policies, the policies are right, and the reviewer approves.

The hole is that a row policy answers one question only, which rows. It never answers the second question, which columns of those rows. That one is answered by GRANT, somewhere else in the file, usually written in a hurry on day one and never looked at again.

The example below is a two-role support desk: agents see their own tickets, managers see the internal notes. Two tables, one audit log, four policies, and all four policies are correct. The schema and the two people in it are invented for this article. No client system appears anywhere in it. Every block of output below is real, from a script run on PostgreSQL 16.15.

[FINDING ONE]

Granting the table grants every column. This is the line almost every quickstart tells you to write, and it is the line that does the damage.

~~~the grant
-- row policies are correct: an agent sees only tickets assigned to them
create policy member_sees_assigned_tickets on app.tickets
  for select to app_member using (assignee_id = app.current_uid());

-- and then, forty lines earlier in the file:
grant select on app.tickets to app_member;
~~~

The UI never renders internal_notes to an agent. The React component does not have it in the query. The designer never drew it. And yet:

~~~Ana, a support agent: leaked
set role app_member;
set app.uid = '1111...1111';
select id, title, internal_notes from app.tickets;

 id |           title           |                        internal_notes
----+---------------------------+---------------------------------------------------------------
  1 | Card declined at checkout | Customer is on the final warning list. Do not offer a refund.
(1 row)
~~~

One row, correctly filtered. Every column of it. Anyone who can open the network tab, or curl the endpoint with the key that shipped in the bundle, can ask for that column by name.

Postgres has had column-level grants since 8.4. Almost nobody uses them.

~~~the fix: grant columns, not tables
revoke select on app.tickets from app_member;
grant select (id, title, customer_name, assignee_id)
  on app.tickets to app_member;   -- internal_notes is not on the list
~~~

~~~the same query, after: refused
select id, title, internal_notes from app.tickets;
ERROR:  permission denied for table tickets

-- and the query the app actually makes still works:
select id, title, customer_name from app.tickets;

 id |           title           |  customer_name
----+---------------------------+------------------
  1 | Card declined at checkout | Northwind Retail
(1 row)
~~~

Note the shape of the failure. It is not a filtered result with the column blanked out, which an attacker can probe around. It is a refusal at the database, before a row is read. There is nothing to probe.

The one wart: the error says permission denied for table tickets even though the table is fine and one column is not. Postgres reports a column privilege failure against the relation, and on older versions the same message said relation rather than table. If your client code shows raw database errors to users, that message will confuse somebody, so map it.

[FINDING TWO]

The publishable key is a published credential. Every one of these stacks has an anonymous role behind the key that ships inside the JavaScript bundle. Not a secret. A username.

Somewhere in month two, a sign-up screen needs to list who is already on the team. One line gets added so the screen works. It works. It ships.

~~~the line
grant select on app.profiles to app_anon;
create policy anon_sees_team on app.profiles
  for select to app_anon using (true);
~~~

The policy says, correctly, that the team list is public. It says nothing about which parts of a person are public, because that is not a question row policies answer.

~~~anybody at all, no account needed: leaked
set role app_anon;
select full_name, phone, bank_sort from app.profiles;

 full_name  |      phone      | bank_sort
------------+-----------------+-----------
 Ana Mehta  | +44 7700 900111 | 60-83-71
 Ben Okafor | +1 202 555 0145 | 21-04-99
(2 rows)
~~~

Personal phone numbers and payroll fields, readable by anyone who views source. In the UK and the EU that is likely to be a notifiable personal data breach rather than a bug ticket: UK GDPR and EU GDPR Article 33 give you 72 hours from becoming aware to tell the regulator, unless the breach is unlikely to risk people's rights. I am an engineer and not your lawyer, but the point stands that this is not a defect you quietly patch on Monday.

~~~the fix: give anon exactly the three columns the screen draws
revoke select on app.profiles from app_anon;
grant select (id, full_name, job_title) on app.profiles to app_anon;
~~~

~~~after: refused
select full_name, phone, bank_sort from app.profiles;
ERROR:  permission denied for table profiles

-- the sign-up screen is unaffected:
select full_name, job_title from app.profiles;

 full_name  |    job_title
------------+-----------------
 Ana Mehta  | Support agent
 Ben Okafor | Support manager
(2 rows)
~~~

Worth saying plainly, because it is the part people argue with: putting those columns in a different table does not fix this on its own. It moves the grant. The thing that fixes it is naming the columns the role is allowed to read, and the useful habit is to write the grant list first, from the screen's actual needs, and let the schema follow.

[FINDING THREE]

The audit log keeps what the live row hides. This is the one I like, because the feature causing it is a good feature. Any serious operations tool records who changed what. Old value, new value, timestamp, done.

Then somebody hides a field from a role, and forgets that every value that field ever held is sitting in a second table with its own, more generous, policy.

~~~the history policy, which is also correct
create policy member_sees_history_of_visible_tickets on app.ticket_history
  for select to app_member using (
    exists (select 1 from app.tickets t
            where t.id = ticket_history.ticket_id
              and t.assignee_id = app.current_uid())
  );
grant select on app.ticket_history to app_member;
~~~

~~~Ana, who cannot see internal_notes on the ticket: leaked
select field, new_value from app.ticket_history where ticket_id = 1;

     field      |                           new_value
----------------+---------------------------------------------------------------
 internal_notes | Customer is on the final warning list. Do not offer a refund.
 title          | Card declined at checkout
(2 rows)
~~~

The field is hidden on the record and legible in its history. If you have ever shipped a change-history panel next to a role-based permission model, go and check this one today. It is the most commonly missed of the three because the history table is usually written by whoever was doing compliance, months after the permission model was written by whoever was doing the schema.

The cheap fix is to grant the fact of the change without the values.

~~~the activity feed does not need the values
revoke select on app.ticket_history from app_member;
grant select (id, ticket_id, field, changed_at)
  on app.ticket_history to app_member;
~~~

~~~after: refused
select field, new_value from app.ticket_history where ticket_id = 1;
ERROR:  permission denied for table ticket_history

-- "Ana changed internal_notes at 02:16" still renders:
select field, changed_at from app.ticket_history where ticket_id = 1;

     field      |            changed_at
----------------+----------------------------------
 internal_notes | 2026-12-19 02:16:54.827917+05:30
 title          | 2026-12-19 02:16:54.827917+05:30
(2 rows)
~~~

Be honest with the client about what this costs them. Agents lose what did the title used to be, which is a real feature they were using. If they need per-field history values, the honest answer is a security definer function that checks the field name against the caller's role and returns the value only when it is allowed, which is more code and more tests. Take the cheap fix now and the expensive one when somebody actually asks. Do not pretend the cheap one is free.

[THE AUDIT QUERY]

The reason all three survive review is that nobody can see the permission model. It is spread over a hundred migration files. So print it, from the catalogue, every build.

The right query asks about access, not about grants. has_column_privilege answers the real question, and per the PostgreSQL documentation it succeeds either if the privilege is held for the whole table, or if there is a column-level grant, which closes the table-level gap too.

~~~run this as superuser, or as the role you are auditing
select
  r.rolname  as grantee,
  c.relname  as table_name,
  string_agg(a.attname, ', ' order by a.attnum) as readable_columns
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
join pg_attribute a on a.attrelid = c.oid
                   and a.attnum > 0 and not a.attisdropped
cross join pg_roles r
where n.nspname = 'app'
  and c.relkind in ('r','p','v','m')
  and r.rolname in ('app_anon','app_member')
  and has_column_privilege(r.oid, c.oid, a.attnum, 'SELECT')
group by r.rolname, c.relname
order by r.rolname, c.relname;
~~~

~~~what it prints after the three fixes
  grantee   |   table_name   |                 readable_columns
------------+----------------+---------------------------------------------------
 app_anon   | profiles       | id, full_name, job_title
 app_member | profiles       | id, full_name, email, phone, bank_sort, job_title
 app_member | ticket_history | id, ticket_id, field, changed_at
 app_member | tickets        | id, title, customer_name, assignee_id
(4 rows)
~~~

Four lines. A reviewer can hold four lines in their head. Snapshot that output into the repository and fail the build when it changes without someone having edited the snapshot in the same commit. Now a new column arriving in a sensitive table is a diff in a pull request instead of a discovery eighteen months later.

The app_member row for profiles still shows the payroll column, and that is correct here: the row policy restricts that role to its own profile, so it is a person reading their own payroll details. Column grants and row policies are two different locks and you need both.

Two things to know before you trust the query. It must run as a superuser or as the audited role, because pg_roles and the privilege functions are themselves permission-bound. And it answers for SELECT only; repeat it for INSERT, UPDATE and REFERENCES, which take column lists too.

[CORRECTION]

Correction, 20 December 2026. The first version of this article used a different query here, built on information_schema.column_privileges, and called it the whole read surface. That was wrong, and wrong in the direction that does damage: it lists grants, and a grant list is not effective access. A reader who put it in CI would have an audit that returns a clean four lines while a role reads a column it was never granted.

Three ways access arrives without showing up under a role's name: a grant to PUBLIC, which every role has and no role is listed as grantee for; a grant to a group role that the role is a member of, where the privilege is inherited but recorded against the group; and a grant made at the table level rather than the column level, which confers every column without naming one.

Here is that failure in this article's own schema. Start from the fixed state above, then add two migrations of a kind every codebase accumulates.

~~~two ordinary migrations, months apart
-- six months later: "the contact sheet needs the phone number"
grant select (phone) on app.profiles to public;

-- nine months later, different developer, reasonable on its own
create role app_support_readers;
grant select (internal_notes) on app.tickets to app_support_readers;
grant app_support_readers to app_anon;
~~~

The old grant-listing query prints exactly the same clean four lines as before. Nothing to review, nothing to diff, build passes. Now ask the database what those roles can actually read, in the same second:

~~~effective access, same database: two extra columns
  grantee   |   table_name   |                 readable_columns
------------+----------------+---------------------------------------------------
 app_anon   | profiles       | id, full_name, phone, job_title
 app_anon   | tickets        | internal_notes
 app_member | profiles       | id, full_name, email, phone, bank_sort, job_title
 app_member | ticket_history | id, ticket_id, field, changed_at
 app_member | tickets        | id, title, customer_name, assignee_id
(5 rows)

-- and anon, the role behind the key in the bundle, proves it:
set role app_anon;
select full_name, phone from app.profiles;

 full_name  |      phone
------------+-----------------
 Ana Mehta  | +44 7700 900111
 Ben Okafor | +1 202 555 0145
(2 rows)
~~~

The internal_notes line is worth sitting with, because it is the two-locks argument arriving from the other direction. Anon now holds the column privilege, and selecting it returns zero rows rather than a permission error: the privilege check passed and row level security turned it away, because anon has no policy on app.tickets. One policy, added by someone who checks the grant list and sees four clean lines, turns that into a leak.

Corrections to this article are made in place with a dated note. Nothing is quietly rewritten.

[WHAT THIS DOES NOT FIX]

The service role. Your server-side key bypasses all of this by design. Every one of these bugs can be reintroduced by one endpoint that uses it carelessly. Column grants protect the path through the public key, which is the path that is exposed.

Writes. This whole article is about SELECT. INSERT and UPDATE take column lists too, and an update policy that lets a role write a column it cannot read is its own kind of fun.

Inference. Narrowing columns does not stop someone learning things from what they can still see. Ordering, counts and timestamps all talk.

Anything above the database. If your application layer joins two permitted queries into a result the user should not have, Postgres cannot help. It only knows what it was asked.

And the limitation of the demonstration itself: this is a clean two-role schema built to make a point. A real system has fifteen roles, a dozen tables where the sensitive column is obvious only to someone who knows the business, and a migration history where the grants were written by four different people. The audit query is the part that survives contact with that. The three findings are just what it usually turns up first.

[RUN IT YOURSELF]

The script that produced every block of output above creates the schema, writes the deliberately wrong grants, shows the leaks, applies the fixes and prints the report. It drops and recreates the schema app and the roles app_anon and app_member, so do not point it at anything you care about.

It needs a local PostgreSQL and a connection that can create roles, which means superuser or CREATEROLE. On a managed Postgres where you only own the database, create the two roles by hand first and delete the role statements at the top. A throwaway container is easier:

~~~a database you can safely destroy
docker run --rm -e POSTGRES_PASSWORD=x -p 5432:5432 postgres:16
~~~

Ask for the script at tarun@theunipick.com and it will be sent back the same day, along with the correction script and both full transcripts.`,
    description: "Three Postgres access-control bugs that pass code review, each shown failing and then fixed with column-level grants, with real psql output and an audit query for CI.",
    tags: ['PostgreSQL', 'Row Level Security', 'Column Level Grants', 'Database Security', 'Supabase', 'Access Control', 'Engineering Teardown'],
    category: 'ENGINEERING',
    date: 'December 19, 2026',
    readTime: '12 min read',
    color: '#6300e2'
  }
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return blogs.find(b => b.slug === slug);
}

export function getAllBlogs(): BlogPost[] {
  return blogs;
}

export function getAllBlogSlugs(): string[] {
  return blogs.map(b => b.slug);
}

export default blogs;
