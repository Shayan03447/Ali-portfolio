import { build, type Draft } from "./build";

// ── Case studies (Case Studies page) ──────────────────────────────────────
// Long, readable write-ups. Each one gets a card on /case-studies and its own
// page at /case-studies/<slug>. Any field you leave out is hidden on the page.
//
// Page sections and the fields that fill them:
//   Header        eyebrow, client_name (big title), tagline, hero_portrait_image,
//                 meta_client, meta_year, meta_role, meta_duration, demo_url
//   Introduction  intro_headline, intro_paragraph, stat_1..3_num / _label
//   Gallery       gallery_images
//   Process       process_title, process_steps
//   Quote         quote_text, quote_author, quote_role, quote_image
//   Solution      solution_heading, solution_paragraph, solution_items
//   Outcome       outcome_heading, outcome_paragraph, outcome_items
//   More          related_slugs (other case studies)

const DRAFTS: Draft[] = [
  {
    // Source: "AI-Powered Outbound Calling Automation with n8n, Retell AI &
    // Google Sheets" (PDF). Written as a delivered client system. The 80% figure
    // is the PDF's own business-impact claim. Client and campaign codes left out.
    slug: "ai-outbound-calling-automation",
    title: "AI Outbound Calling Automation",
    category: "automation",
    card_image: "/assets/imgs/case-studies/outbound-calling-card.webp",
    hero_portrait_image: "/assets/imgs/case-studies/outbound-calling-hero.webp",
    metric_value: "80%",
    metric_label: "less manual calling effort",
    tags: ["n8n", "Retell AI", "Voice AI"],

    // ── Header ──
    eyebrow: "Case study · Voice AI automation",
    client_name: "AI Outbound Calling Automation",
    tagline:
      "An n8n pipeline that turns a Google Sheet of leads into paced, limit-safe AI phone calls, and tracks every call back in the sheet.",
    meta_client: "Outbound sales & lead qualification team",
    meta_role: "Automation engineering: design & build",

    // ── Introduction: the challenge ──
    intro_headline: "Big lead lists. Manual dialling. No control.",
    intro_paragraph:
      "The client ran outbound campaigns from large lead lists in Google Sheets. Calling by hand was slow, and basic auto-diallers caused their own problems: no control over concurrency, so calls were throttled or dropped; phone numbers in mixed formats, with extensions lost; no live view of who had been called; and no sensible pacing between calls. They needed a system that could run safely at scale, without anyone watching it.",
    stat_1_num: "80%+",
    stat_1_label: "less manual calling effort",
    stat_2_num: "100s",
    stat_2_label: "of calls per run, safely batched",
    stat_3_num: "E.164",
    stat_3_label: "phone format enforced before every call",

    // ── Approach ──
    process_title: "From spreadsheet row to AI phone call, in six steps.",
    process_steps: [
      {
        num: "01",
        title: "Campaign form",
        desc: "The operator sets the campaign type, concurrency, schedule and the gap between calls. One workflow serves every campaign.",
      },
      {
        num: "02",
        title: "Lead retrieval",
        desc: "Eligible leads are pulled from Google Sheets by status, with a safety cap on how many are processed per run.",
      },
      {
        num: "03",
        title: "Concurrency control",
        desc: "Checks Retell's live concurrency, then batches calls into free slots only, with a configurable wait between calls.",
      },
      {
        num: "04",
        title: "Number cleaning",
        desc: "JavaScript normalises every number to E.164, extracts extensions (ext, x, #) and blocks invalid or empty numbers.",
      },
      {
        num: "05",
        title: "AI call",
        desc: "Retell AI places the call, with the agent personalised per lead through LLM variables. Errors are caught without stopping the run.",
      },
      {
        num: "06",
        title: "Status update",
        desc: "The lead's row is marked \"Called\" as soon as the call starts, so no one is called twice.",
      },
    ],

    // ── Key insight ──
    quote_image: "/assets/imgs/pages/img-165.webp",
    quote_text:
      "A calling bot is easy. One that respects API limits, cleans every number and never calls the same lead twice is what makes it production-ready.",
    quote_author: "The principle",
    quote_role: "Behind the workflow",

    // ── Solution & impact ──
    solution_heading: "One n8n workflow, built for scale and safety.",
    solution_paragraph:
      "Everything runs as a single visual workflow in n8n, connecting Retell AI, Google Sheets and custom JavaScript. The team launches a campaign from a form instead of a dialler.",
    solution_items: [
      "Fully automated outbound AI calling",
      "Dynamic concurrency control and safe batching for large lead lists",
      "Phone number normalisation with extension-aware calling",
      "Per-lead agent personalisation through LLM variables",
      "Real-time status updates in Google Sheets",
      "Error-resilient design: one failed call never stops the run",
    ],
    outcome_heading: "Business impact",
    outcome_paragraph:
      "Outbound campaigns now run from a spreadsheet and a form, with no one dialling by hand.",
    outcome_items: [
      "Manual calling effort reduced by over 80%",
      "Bigger campaigns without hiring extra agents",
      "Accurate call tracking, updated automatically",
      "Calls stay within API limits and pacing rules",
      "Reusable for sales outreach, follow-ups, appointment confirmations and research calls",
    ],
    related_slugs: ["shaiker-influencer-matching"],
  },
  {
    // Source: "THE SHAIKER — AI Influencer Matching Engine" proposal (PDF) plus
    // Confirmed by the owner: fully built, client name may be shown, stack is
    // LangGraph / CrewAI / Google ADK. No metrics measured yet, so no result numbers.
    slug: "shaiker-influencer-matching",
    title: "AI Influencer Matching Engine",
    category: "ai-agents",
    card_image: "/assets/imgs/case-studies/shaiker-matching-card.webp",
    hero_portrait_image: "/assets/imgs/case-studies/shaiker-matching-hero.webp",
    metric_value: "70+",
    metric_label: "score to make the shortlist",
    tags: ["Multi-agent", "LangGraph", "CrewAI"],

    // ── Header ──
    eyebrow: "Case study · Multi-agent matching engine",
    client_name: "AI Influencer Matching Engine",
    tagline:
      "An AI engine that reads a brand, profiles influencers, scores every match from 0 to 100 and reaches out to the creators worth working with. Built for SHAIKER.",
    meta_client: "SHAIKER",
    meta_role: "AI engineering: design & build",

    // ── Introduction: the challenge ──
    intro_headline: "Great brand films. Now they need the right faces.",
    intro_paragraph:
      "SHAIKER produces high-end, AI-generated brand films. The next step was putting those films in front of the right audiences through influencers. But picking creators by hand doesn't scale, and follower counts say little about whether a creator's audience, values and style actually fit a brand. SHAIKER needed a system that judges fit the same way every time, and handles the outreach as well.",
    stat_1_num: "0–100",
    stat_1_label: "match score for every brand–influencer pair",
    stat_2_num: "70+",
    stat_2_label: "score needed to make the shortlist",
    stat_3_num: "5",
    stat_3_label: "weighted signals behind every score",

    // ── Approach ──
    process_title: "Six steps, from brand to outreach, run by AI agents.",
    process_steps: [
      {
        num: "01",
        title: "Brand analysis",
        desc: "Scans the brand's website and social channels to extract its tone, style, audience and keywords.",
      },
      {
        num: "02",
        title: "Influencer profiling",
        desc: "Pulls Instagram and TikTok data: engagement, niche, content style and audience demographics.",
      },
      {
        num: "03",
        title: "Match scoring",
        desc: "Scores every pair from 0 to 100: audience fit 40%, values/ESG 25%, style fit 20%, reputation 10%, risk flags 5%.",
      },
      {
        num: "04",
        title: "Filtering",
        desc: "Only influencers scoring 70 or higher make the shortlist. Everyone else is filtered out automatically.",
      },
      {
        num: "05",
        title: "Network management",
        desc: "Qualified creators join a private influencer database with quality scores and automated onboarding.",
      },
      {
        num: "06",
        title: "Outreach",
        desc: "Personalised emails and DMs with a collaboration offer, followed up automatically.",
      },
    ],

    // ── Key insight ──
    quote_image: "/assets/imgs/pages/img-176.webp",
    quote_text:
      "Follower count shows reach, not fit. The engine scores what actually matters to a brand: audience, values, style and risk.",
    quote_author: "The principle",
    quote_role: "Behind the matching score",

    // ── Solution & results ──
    solution_heading: "A team of AI agents, one for each job.",
    solution_paragraph:
      "Built as a multi-agent system with LangGraph, CrewAI and Google ADK. Each agent owns one step of the pipeline, and the scoring weights are explicit, so every match can be explained.",
    solution_items: [
      "Brand Analyzer: builds a brand profile from its website and socials",
      "Influencer Profiler: profiles creators from Instagram and TikTok data",
      "Matching Engine: a weighted 0–100 score across five signals",
      "Influencer database: a private network with quality scores and onboarding",
      "Outreach Agent: personalised emails and DMs, offers and follow-ups",
      "Matching dashboard and admin panel for the SHAIKER team",
    ],
    outcome_heading: "What changed",
    outcome_paragraph:
      "Influencer selection went from a manual judgement call to a consistent, scored process that runs from brand analysis to outreach.",
    outcome_items: [
      "Every match is scored the same way, on the same five signals",
      "Only creators scoring 70+ reach the shortlist",
      "Outreach and follow-ups run automatically",
      "A growing private network of vetted influencers",
      "Faster campaign setup for every new brand film",
    ],
    related_slugs: ["ai-outbound-calling-automation"],
  },
  {
    // Source: "Automated Product Intelligence for Salla E-commerce Stores" deck (PDF).
    // Built. The 10+ hours/week figure is the deck's own impact claim.
    slug: "salla-product-scraper",
    title: "Salla Product Intelligence Pipeline",
    category: "automation",
    card_image: "/assets/imgs/case-studies/salla-scraper-card.webp",
    hero_portrait_image: "/assets/imgs/case-studies/salla-scraper-hero.webp",
    metric_value: "10+",
    metric_label: "hours of research saved weekly",
    tags: ["n8n", "Web Scraping", "JavaScript"],

    // ── Header ──
    eyebrow: "Case study · No-code scraping pipeline",
    client_name: "Salla Product Intelligence Pipeline",
    tagline:
      "An n8n pipeline that turns any Salla store URL into a structured product catalog: every category, every product, its name, image and link, with no server to run.",
    meta_client: "E-commerce research",
    meta_role: "Design & build",

    // ── Introduction: the problem ──
    intro_headline: "Tracking products by hand across stores doesn't scale.",
    intro_paragraph:
      "Salla powers a huge number of Saudi online stores. Keeping track of competitors' products, prices and catalog changes across hundreds of them by hand takes hours, and there was no single way to do it. Worse, stores don't share one URL structure, so a simple scraper breaks on the first store that's built differently.",
    stat_1_num: "10+ hrs",
    stat_1_label: "of manual research saved every week",
    stat_2_num: "100s",
    stat_2_label: "of stores, with no extra effort",
    stat_3_num: "0",
    stat_3_label: "servers: it runs entirely inside n8n",

    // ── Approach ──
    process_title: "From a store URL to a full product catalog.",
    process_steps: [
      {
        num: "01",
        title: "Read store URLs",
        desc: "Store URLs are pulled from Google Sheets, so adding a store is just adding a row.",
      },
      {
        num: "02",
        title: "Find categories",
        desc: "An HTTP Request node fetches the store, and JavaScript with regex extracts every category link.",
      },
      {
        num: "03",
        title: "Find products",
        desc: "Each category is browsed in a loop with polite waits between requests, collecting every product link.",
      },
      {
        num: "04",
        title: "Save structured data",
        desc: "Each product's name, image and link is written back to Google Sheets, ready to analyse.",
      },
    ],

    // ── Key insight ──
    quote_image: "/assets/imgs/pages/img-140.webp",
    quote_text:
      "Real stores are messy. The pipeline only became reliable once it handled the cases that broke it: wrong base URLs, Arabic links and two different URL formats.",
    quote_author: "What broke, and how I fixed it",
    quote_role: "Lessons from the build",

    // ── Solution & impact ──
    solution_heading: "Three bugs found, three fixes shipped.",
    solution_paragraph:
      "Testing on real Salla stores surfaced three problems. Each one was fixed in the JavaScript code nodes, so the pipeline now works across store setups.",
    solution_items: [
      "Wrong base URL: the domain was extracted with the path attached. Fixed by taking only the scheme and host",
      "Arabic URLs discarded: a filter on encoded characters dropped every Arabic product link. Fixed by removing it",
      "Two URL formats: only /p123-style links matched. Added support for short alphanumeric slugs like /weYmRn",
      "Built as a visual n8n workflow with HTTP Request and Code nodes",
      "Waits between requests to keep scraping polite and stable",
    ],
    outcome_heading: "Impact",
    outcome_paragraph:
      "From a URL to a full product catalog, automatically: no manual work, no server setup and no code deployment.",
    outcome_items: [
      "10+ hours a week of manual product research saved",
      "Any Salla store can be monitored automatically",
      "An always up-to-date product catalog in Google Sheets",
      "Scales to hundreds of stores with no extra effort",
      "Next: prices from product pages, pagination and a monitoring dashboard",
    ],
    related_slugs: ["ai-outbound-calling-automation"],
  },
  {
    // Source: "AI-Powered HR Automation System" (PDF). Written as a system design /
    // architecture blueprint, so the page says "designed", not "built".
    slug: "ai-hr-automation-system",
    title: "AI-Powered HR Automation System",
    category: "ai-agents",
    card_image: "/assets/imgs/case-studies/hr-automation-card.webp",
    hero_portrait_image: "/assets/imgs/case-studies/hr-automation-hero.webp",
    metric_value: "8",
    metric_label: "AI agents across 5 HR modules",
    tags: ["Multi-agent", "LangGraph", "n8n"],

    // ── Header ──
    eyebrow: "Case study · Multi-agent system design",
    client_name: "AI-Powered HR Automation System",
    tagline:
      "A multi-agent system design that automates HR end to end: hiring, onboarding, attendance and leave, payroll and performance, with people kept in charge of decisions.",
    meta_client: "HR teams",
    meta_role: "System architecture & design",

    // ── Introduction: the problem ──
    intro_headline: "HR teams spend their days on work a system could do.",
    intro_paragraph:
      "Collecting resumes from email, LinkedIn and job portals, reading them one by one, scheduling interviews, chasing documents, approving leave, calculating salaries, generating payslips: most HR work is repetitive and rule-based. I designed a system that automates the five core HR modules with AI agents for the judgement-heavy parts and workflow automation for everything else.",
    stat_1_num: "5",
    stat_1_label: "HR modules covered end to end",
    stat_2_num: "8",
    stat_2_label: "specialised AI agents",
    stat_3_num: "75+",
    stat_3_label: "match score to reach the shortlist",

    // ── Approach ──
    process_title: "Five modules, from first resume to promotion.",
    process_steps: [
      {
        num: "01",
        title: "Recruitment",
        desc: "Collect resumes from every channel, parse skills and experience, score them against the job description, shortlist 75+, and book interviews in Google Calendar.",
      },
      {
        num: "02",
        title: "Onboarding",
        desc: "Generate offer letters, collect and check documents for missing or expired ones, then trigger company email, Slack, payroll and system access.",
      },
      {
        num: "03",
        title: "Attendance & leave",
        desc: "Sync attendance, detect lateness, check leave balance and policy, auto-approve when it matches, and flag unusual absence patterns.",
      },
      {
        num: "04",
        title: "Payroll",
        desc: "Calculate basic pay, overtime, bonuses, deductions and tax, then generate payslips and the bank transfer file.",
      },
      {
        num: "05",
        title: "Performance",
        desc: "Track KPIs from task tools, analyse manager and peer feedback, and suggest promotions, increments or warnings for review.",
      },
    ],

    // ── Key insight ──
    quote_image: "/assets/imgs/pages/img-118.webp",
    quote_text:
      "Agents score, sort and suggest. People hire, promote and decide. That line is what makes HR automation safe.",
    quote_author: "The principle",
    quote_role: "Behind the design",

    // ── Solution & architecture ──
    solution_heading: "Eight agents, one modern AI SaaS stack.",
    solution_paragraph:
      "Each judgement-heavy task gets its own agent: recruitment screening, resume scoring, interview assistance, policy validation, leave approval, payroll calculation, performance analysis and HR analytics.",
    solution_items: [
      "Frontend: React HR dashboard, admin panel and employee portal",
      "Backend: Python and FastAPI for business rules, APIs and auth",
      "Data: PostgreSQL for employees, leave, payroll and AI scores",
      "AI: LangGraph workflows, OpenAI and a Pinecone vector database",
      "Automation: n8n for emails, scheduling, payroll triggers and notifications",
      "Security: JWT, Google OAuth and role-based access (admin, HR, manager, employee)",
    ],
    outcome_heading: "Designed to deliver",
    outcome_paragraph:
      "A blueprint for taking repetitive work off HR teams while keeping every important decision with a person.",
    outcome_items: [
      "Faster hiring: resumes scored and ranked automatically",
      "Smoother onboarding: documents and accounts handled without chasing",
      "Policy-consistent leave and accurate payroll every month",
      "Performance insight from data, not just memory",
      "Deployable with Docker, GitHub Actions and AWS",
    ],
    related_slugs: ["shaiker-influencer-matching"],
  },
];

export const CASE_STUDIES = DRAFTS.map(build);
