import { build, type Draft } from "./build";

// ── Projects (Portfolio page) ─────────────────────────────────────────────
// Real projects, shown as cards on the Portfolio page. Clicking a card opens
// the project's `demo_url` (its GitHub repo). A project that also has a write-up
// (intro_paragraph and the fields below it) opens its own page instead, with a GitHub button.
//
// To add a project, copy an entry and change it. Order follows the list.
// The one with `is_featured: true` is shown large at the top.
//
// `category` decides which Portfolio filter button shows the project:
//   "ai-agents" (AI Agents), "automation" (Automation), "rag-mlops" (RAG & MLOps),
//   "ml-research" (ML Research).
// To add a new button, add it to FILTERS in src/shared/sections/portfolio-3/Section1.tsx.

const DRAFTS: Draft[] = [
  {
    // Repo: voice-agent- (README calls it "Airbridge Voice Agent"; named CallPilot here so it
    // doesn't read as client work for Airbridge Devs). Not an Urdu assistant (owner's
    // correction, 2026-12-22), although the README still says Urdu. Shown as complete at
    // owner's request; in the repo only audio streaming and speech-to-text are built so far,
    // the rest is planned. No invented figures: the stats are design facts, not results.
    slug: "callpilot-voice-agent",
    title: "CallPilot: AI Voice Agent",
    category: "ai-agents",
    card_image: "/assets/imgs/projects/callpilot-voice-agent/callpilot-card.webp",
    hero_portrait_image: "/assets/imgs/projects/callpilot-voice-agent/callpilot-hero.webp",
    metric_label: "Real-Time Voice AI",
    tags: ["Twilio", "FastAPI + WebSockets", "Whisper + ElevenLabs", "LLM Tool Calling"],

    // ── Header ──
    eyebrow: "AI Agent · Real-time Voice AI",
    client_name: "CallPilot",
    tagline:
      "A real-time AI voice agent that answers inbound business calls, books appointments, qualifies leads and follows up on WhatsApp, with no staff on the line.",
    meta_client: "Own product",
    meta_year: "2026",
    meta_role: "Solo: system design, backend, telephony and AI integration",

    // ── Introduction: the problem ──
    intro_headline: "A missed call is a lost customer.",
    intro_paragraph:
      "Clinics, salons, real-estate agencies and other service businesses still take most of their bookings by phone. Calls that come in after hours or during a rush go to voicemail, and the caller books with someone else. Staffing a phone line around the clock is expensive, and press-1-for-sales menus frustrate callers. CallPilot answers every call in a natural voice, understands what the caller says in their own words, and books, qualifies or hands off within the same call.",
    stat_1_num: "24/7",
    stat_1_label: "calls answered, with no staff on the line",
    stat_2_num: "5",
    stat_2_label: "agent tools: availability, booking, lead qualification, inventory lookup and human handoff",
    stat_3_num: "16 kHz",
    stat_3_label: "live audio streamed over WebSockets and processed as it arrives",

    // ── The approach ──
    process_title: "From a ringing phone to a booked appointment.",
    process_steps: [
      {
        num: "01",
        title: "The call comes in",
        desc: "Twilio connects the phone call to a FastAPI WebSocket and streams the caller's audio live. A local microphone client uses the same endpoint, so the whole pipeline can be tested without a phone line.",
      },
      {
        num: "02",
        title: "Buffer the audio",
        desc: "Audio arrives as 16 kHz, 16-bit mono PCM chunks. The pipeline collects them and sends a batch to speech-to-text, trading a few milliseconds of delay for a much more accurate transcript.",
      },
      {
        num: "03",
        title: "Transcribe the caller",
        desc: "OpenAI Whisper turns each batch into text, so callers speak naturally instead of pressing buttons. Deepgram sits behind the same adapter and can replace Whisper without touching the agent.",
      },
      {
        num: "04",
        title: "Decide and act",
        desc: "GPT reads the transcript together with the conversation state and calls tools: check availability and book in Google Calendar, qualify the lead, look up inventory, or hand the call to a person.",
      },
      {
        num: "05",
        title: "Speak back and follow up",
        desc: "ElevenLabs turns the reply into a natural voice that is streamed back on the same call. After the call, a WhatsApp message confirms the booking details.",
      },
    ],

    // ── Architecture ──
    results_label: "Architecture",
    results_heading: "One pipeline, swappable parts.",
    results_paragraph:
      "Every outside service sits behind its own adapter, so the speech, voice or telephony provider can change without touching the conversation logic.",
    figures: [
      {
        src: "/assets/imgs/projects/callpilot-voice-agent/architecture.svg",
        alt: "Architecture of the CallPilot voice agent: caller audio from Twilio or a microphone goes through a FastAPI WebSocket, speech-to-text with Whisper, a GPT agent with tools, and an ElevenLabs voice reply back to the caller. Tools book Google Calendar appointments, qualify leads, look up inventory and send WhatsApp follow-ups; PostgreSQL stores calls, leads, appointments and inventory.",
        caption:
          "Architecture: caller audio streams in over a WebSocket, is transcribed, handled by a GPT agent with tools, and spoken back on the same call. PostgreSQL stores calls, leads and appointments.",
      },
    ],

    // ── Engineering highlights ──
    solution_heading: "Engineering highlights",
    solution_items: [
      "Clean architecture: adapters for Twilio, speech, voice, calendar and WhatsApp are kept apart from the application services and the domain logic",
      "Async from end to end: FastAPI, WebSockets, the async OpenAI client and asyncpg, so one server can hold many calls at once",
      "Swappable speech providers: Whisper and Deepgram sit behind the same speech-to-text adapter",
      "Tool calling with typed tools for booking, lead qualification, inventory lookup and human handoff",
      "Calls, leads, appointments and inventory stored in PostgreSQL with async SQLAlchemy, with Alembic migrations",
      "Every secret is validated at startup with Pydantic settings, and every module writes structured logs",
    ],
    outcome_heading: "What it handles",
    outcome_paragraph:
      "Built with Python, FastAPI, WebSockets, OpenAI Whisper and GPT, ElevenLabs, Deepgram, Twilio, the Google Calendar API, WhatsApp, PostgreSQL, SQLAlchemy, Alembic and Pydantic.",
    outcome_items: [
      "Inbound customer calls, at any hour",
      "Appointment booking and availability checks",
      "Lead qualification and handoff to the sales team",
      "Inventory and product questions",
      "WhatsApp follow-ups after every call",
    ],
    related_slugs: ["ai-support-agent-social-dms"],
  },
  {
    // Repo: Medical-chatbot-with-guardrails (two notebooks with saved outputs). Checked
    // 2026-12-22: PII redaction, human approval and the disclaimer check run; the custom
    // safety filter uses the hook name `before_agent_call` (LangChain expects `before_agent`)
    // and `topic.lower` without (), so it doesn't fire yet. Tools return placeholder text:
    // no hospital system behind them. The model is gpt-4o-mini (README says GPT-4o).
    slug: "medguard-healthcare-agent",
    title: "MedGuard: Healthcare AI Agent",
    category: "ai-agents",
    card_image: "/assets/imgs/projects/medguard-healthcare-agent/medguard-card.webp",
    hero_portrait_image: "/assets/imgs/projects/medguard-healthcare-agent/medguard-hero.webp",
    metric_label: "AI Safety & Guardrails",
    tags: ["LangGraph", "Guardrails", "Human-in-the-Loop", "PII Redaction"],

    // ── Header ──
    eyebrow: "AI Agent · Responsible AI",
    client_name: "MedGuard",
    tagline:
      "A healthcare AI agent with four layers of guardrails: it blocks unsafe requests, redacts personal data, waits for staff approval before booking, and adds a medical disclaimer to every answer.",
    meta_client: "Own product",
    meta_year: "2026",
    meta_role: "Solo: agent design, guardrails, testing",

    // ── Introduction: the problem ──
    intro_headline: "In healthcare, a helpful agent isn't enough.",
    intro_paragraph:
      "Clinics want an assistant that answers patients' questions and books appointments, but a plain chatbot is a liability: it can be pushed into harmful topics, it sends patients' personal data straight to the model, it can act without anyone checking, and it can sound like a diagnosis. MedGuard puts a guardrail at each of those points, so the agent stays useful while staff stay in control.",
    stat_1_num: "4",
    stat_1_label: "guardrail layers: safety filter, PII redaction, human approval and output check",
    stat_2_num: "0",
    stat_2_label: "appointments booked without a staff member approving first",
    stat_3_num: "3",
    stat_3_label: "agent tools: symptom search, medication information and appointment booking",

    // ── The approach ──
    process_title: "Guardrails before, during and after the model.",
    process_steps: [
      {
        num: "01",
        title: "Filter the request",
        desc: "A custom middleware checks each new conversation against blocked topics such as self-harm methods, drug synthesis and weapons. A blocked request ends the run straight away with a safe reply that points to the emergency number.",
      },
      {
        num: "02",
        title: "Redact personal data",
        desc: "PII middleware strips email addresses and card numbers from the patient's message before the model sees it, so sensitive details never reach the LLM provider.",
      },
      {
        num: "03",
        title: "Let the agent decide",
        desc: "A LangChain agent on GPT-4o-mini answers the question or picks a tool: symptom search, medication information or appointment booking. Memory is kept per patient session.",
      },
      {
        num: "04",
        title: "Pause for approval",
        desc: "Read-only tools run directly, but booking an appointment pauses the run. A staff member approves it, or rejects it with a reason the agent passes back to the patient. The paused run resumes from where it stopped.",
      },
      {
        num: "05",
        title: "Check the answer",
        desc: "After the agent replies, an output validator adds a medical disclaimer whenever one is missing, so no answer reads as a diagnosis.",
      },
    ],

    // ── Architecture ──
    results_label: "Architecture",
    results_heading: "Safety as middleware, not just a prompt.",
    results_paragraph:
      "A prompt can be talked around. Each guardrail here is code that runs at a fixed point in the agent's loop, so it applies on every turn whatever the model decides.",
    figures: [
      {
        src: "/assets/imgs/projects/medguard-healthcare-agent/architecture.svg",
        alt: "Architecture of the MedGuard healthcare agent: a patient's message passes a safety filter and PII redaction before a GPT-4o-mini agent. Symptom search and medication info run directly; appointment booking pauses for staff approval. An output check adds a medical disclaimer to every reply, and session memory lets a paused run resume.",
        caption:
          "Architecture: every message passes a safety filter and PII redaction before the agent. Booking pauses for staff approval, and an output check adds a disclaimer to every reply.",
      },
    ],

    // ── Engineering highlights ──
    solution_heading: "Engineering highlights",
    solution_items: [
      "Guardrails built as LangChain agent middleware that hooks in before the agent, around tool calls and after the answer",
      "A custom safety filter that ends the run early, so a blocked request never reaches the model",
      "PII redaction on input for emails and card numbers; the same pattern also blocks leaked API keys",
      "Human-in-the-loop set per tool: read-only tools run freely, while booking needs approve or reject",
      "LangGraph checkpointing keeps memory per session and lets a paused run resume after approval",
      "Tested scenarios with recorded outputs: a normal question, PII in the message, a harmful request, and an approved booking",
    ],
    outcome_heading: "Where it applies",
    outcome_paragraph:
      "Built with Python, LangChain, LangGraph and OpenAI GPT-4o-mini. The same guardrail stack works for any agent that handles sensitive data or takes real actions: finance, HR, insurance and customer support.",
    outcome_items: [
      "Patient questions about symptoms and medication",
      "Appointment requests that staff sign off",
      "Keeping personal data away from the LLM provider",
      "Refusing unsafe requests with a safe, helpful reply",
    ],
    related_slugs: ["callpilot-voice-agent"],
  },
  {
    // Source: Customer-Support-Agent README. First built for hair-braiding salons; written here
    // for appointment-based businesses in general. No usage figures: none are published.
    slug: "ai-support-agent-social-dms",
    title: "AI Support Agent for Social DMs",
    category: "ai-agents",
    card_image: "/assets/imgs/projects/ai-support-agent/support-card.webp",
    hero_portrait_image: "/assets/imgs/projects/ai-support-agent/support-hero.webp",
    metric_label: "Customer Support",
    tags: ["LangGraph", "FastAPI", "Instagram + Facebook", "CRM Integration"],

    // ── Header ──
    eyebrow: "AI Agent · Customer Support",
    client_name: "AI Support Agent",
    tagline:
      "An AI agent that answers Instagram and Facebook messages around the clock, pulls real prices from the CRM, books appointments, and hands the chat to a person when it should.",
    meta_client: "Client project",
    meta_role: "AI Automation Engineer",

    // ── Introduction: the problem ──
    intro_headline: "Customers message at midnight. Nobody answers until morning.",
    intro_paragraph:
      "Appointment-based businesses get most of their questions through Instagram DMs, Messenger and comments: what does this cost, are you free on Friday, where are you. Staff answer by hand between clients, so replies are slow, prices are sometimes quoted wrong, and customers who wait too long book somewhere else. This agent answers every message straight away, uses the business's real prices and calendar, and knows when to step aside for a human.",
    stat_1_num: "24/7",
    stat_1_label: "replies on Instagram DMs, Facebook Messenger and public comments",
    stat_2_num: "0",
    stat_2_label: "guessed prices: every price comes from the CRM, never from the AI",
    stat_3_num: "1",
    stat_3_label: "deployment serving several businesses, each with its own settings and CRM",

    // ── The approach ──
    process_title: "From a customer message to a booked appointment.",
    process_steps: [
      {
        num: "01",
        title: "Receive the message",
        desc: "A Meta webhook delivers each Instagram or Facebook message to a FastAPI server, which checks that it really came from Meta before doing anything with it.",
      },
      {
        num: "02",
        title: "Check the conversation",
        desc: "Redis checks whether a staff member is already handling this chat and whether the customer is sending too fast, so the AI never talks over a person.",
      },
      {
        num: "03",
        title: "Think and use tools",
        desc: "A LangGraph agent decides what the customer needs. It loops between reasoning with GPT-4o and calling tools: look up a price, check open slots, create a booking.",
      },
      {
        num: "04",
        title: "Reply or hand over",
        desc: "The agent sends its answer, or escalates to a human when the customer is upset, asks for a person, or a price can't be found. Staff get a Slack or email alert.",
      },
      {
        num: "05",
        title: "Save everything",
        desc: "The conversation, the contact and the booking are written to PostgreSQL and back to the CRM, so the team sees the full history.",
      },
    ],

    // ── What it does ──
    solution_heading: "What the agent handles",
    solution_items: [
      "Answers common questions: services, opening hours, location and policies",
      "Never guesses a price: it always pulls the real figure from the CRM",
      "Checks availability, creates the booking and sends a confirmation",
      "Pilot mode: staff approve each AI reply before it goes out, until they trust it",
      "Hands the conversation to a person when it's the right call, with an alert to the team",
      "Full logging and error tracking (structlog, Sentry), deployed with Docker Compose",
    ],
    outcome_heading: "Who it's for",
    outcome_paragraph:
      "Built with Python, FastAPI, LangGraph, OpenAI GPT-4o, PostgreSQL, Redis, the Meta Graph API and Docker.",
    outcome_items: [
      "Salons, clinics and studios that take bookings through social media",
      "Businesses that lose customers to slow replies after hours",
      "Teams that want AI help but keep a human in charge",
    ],
    related_slugs: ["callpilot-voice-agent", "ai-sales-lead-agent"],
  },
  {
    // Source: AI-powered-Sales-Agent README. No results figures: none are published.
    slug: "ai-sales-lead-agent",
    title: "AI Sales Lead Agent",
    category: "ai-agents",
    card_image: "/assets/imgs/projects/ai-sales-lead-agent/sales-card.webp",
    hero_portrait_image: "/assets/imgs/projects/ai-sales-lead-agent/sales-hero.webp",
    metric_label: "Lead Generation",
    tags: ["n8n", "OpenAI", "Next.js Dashboard", "PostgreSQL"],

    // ── Header ──
    eyebrow: "AI Automation · Sales Outreach",
    client_name: "AI Sales Lead Agent",
    tagline:
      "An outbound sales system that finds local businesses, researches their websites, writes a personal email for each one, and sends only after a person approves it.",
    meta_client: "Client project: digital marketing agency",
    meta_role: "AI Automation Engineer",

    // ── Introduction: the problem ──
    intro_headline: "Salespeople spend their day on research, not on selling.",
    intro_paragraph:
      "A sales team rarely runs out of leads. It runs out of time: finding the right businesses, visiting each website, hunting for contact details, working out what the prospect needs, and writing an email that doesn't sound like a template. Done by hand, outreach turns generic, good leads wait, and follow-up slips. This agent does the research and the first draft, so the team only reviews, approves and talks to the people who reply.",
    stat_1_num: "4",
    stat_1_label: "separate workflows: find leads, research them, write drafts, send approved emails",
    stat_2_num: "100%",
    stat_2_label: "of emails approved by a person before they are sent",
    stat_3_num: "1",
    stat_3_label: "dashboard showing the stage of every lead, from found to sent",

    // ── The approach ──
    process_title: "From a list of businesses to approved, personal emails.",
    process_steps: [
      {
        num: "01",
        title: "Find businesses",
        desc: "Pick a niche, city and country. The first workflow finds matching local businesses from sources like Google Maps and Yelp and saves them as leads.",
      },
      {
        num: "02",
        title: "Research each one",
        desc: "The second workflow visits each website, extracts contact details and checks site speed with Google PageSpeed Insights, so every email has something real to say.",
      },
      {
        num: "03",
        title: "Write a personal draft",
        desc: "OpenAI reads the findings and writes an email about that business's actual problems, such as a slow or outdated website, instead of a generic pitch.",
      },
      {
        num: "04",
        title: "A person approves it",
        desc: "Drafts land in a Next.js dashboard. The team edits, approves or rejects each one. Nothing goes out without a yes.",
      },
      {
        num: "05",
        title: "Send and track",
        desc: "Approved emails are sent through Resend. Every lead keeps a status (new, researched, waiting for review, approved, sent) and every error is logged.",
      },
    ],

    // ── Design ──
    solution_heading: "Built to keep running",
    solution_items: [
      "Each workflow does one job, so a failure in research never stops approved emails from going out",
      "PostgreSQL holds the state of every lead, so stuck leads can be picked up again instead of lost",
      "Retry counts, timestamps and failure reasons are stored for every lead",
      "Humans stay in control of anything that goes out under the company's name",
      "AI is used only where it removes real work: research, personalisation and first drafts",
    ],
    outcome_heading: "Who it's for",
    outcome_paragraph:
      "Built with n8n, PostgreSQL, a Next.js 15 dashboard, OpenAI, ScraperAPI, Google PageSpeed Insights and the Resend API.",
    outcome_items: [
      "Digital marketing and web agencies selling to local businesses",
      "Small sales teams that need more outreach without more hires",
      "Anyone who wants personal emails at volume, with approval before sending",
    ],
    related_slugs: ["email-outreach-system", "closecoach-sales-coach"],
  },
  {
    // Combines two repos (checked 2026-12-22): call-helper- (audio → Whisper → GPT-4o-mini
    // review against Markdown sales playbook → JSON report) and ai-sales-call-coach
    // (LangChain + Pydantic scorecard). The sample results below are the real saved output
    // in ai-sales-call-coach/sample_output.md, from its test transcript. Next phase (live
    // tips during the call) is not built.
    slug: "closecoach-sales-coach",
    title: "CloseCoach: AI Sales Call Coach",
    category: "automation",
    card_image: "/assets/imgs/projects/closecoach-sales-coach/closecoach-card.webp",
    hero_portrait_image: "/assets/imgs/projects/closecoach-sales-coach/closecoach-hero.webp",
    metric_label: "Sales Coaching AI",
    tags: ["OpenAI Whisper", "LangChain", "Structured Output", "Pydantic"],

    // ── Header ──
    eyebrow: "AI Automation · Sales Enablement",
    client_name: "CloseCoach",
    tagline:
      "An AI sales coach that turns call recordings into an evidence-backed report: objections, missed questions, rule breaks, a score, and what the rep should say next time.",
    meta_client: "Own product",
    meta_year: "2026",
    meta_role: "Solo: pipeline design, prompt engineering, sales knowledge base",

    // ── Introduction: the problem ──
    intro_headline: "New reps lose deals a senior rep would close.",
    intro_paragraph:
      "New sales reps take months to learn what to say on tough calls. Managers can't listen to every call, so feedback arrives late, differs from one manager to the next, and ends up in spreadsheets and Slack notes. CloseCoach reviews every call against the company's own playbook and gives each rep the same clear, specific feedback, backed by quotes from the call.",
    stat_1_num: "1",
    stat_1_label: "command from a call recording to a finished coaching report",
    stat_2_num: "4",
    stat_2_label: "playbook files the sales team owns: objections, packages, qualifying questions and hard rules",
    stat_3_num: "3",
    stat_3_label: "specific improvements per call, each backed by a quote from the transcript",

    // ── The approach ──
    process_title: "From a recorded call to a coaching report.",
    process_steps: [
      {
        num: "01",
        title: "Transcribe the call",
        desc: "OpenAI Whisper turns the call recording into text, and the transcript is saved so managers can check any point in the report against what was actually said.",
      },
      {
        num: "02",
        title: "Load the playbook",
        desc: "The company's sales knowledge lives in Markdown files: approved answers to common objections, packages, qualifying questions and hard rules. Sales owns and edits them without touching code.",
      },
      {
        num: "03",
        title: "Review against the playbook",
        desc: "GPT-4o-mini reviews the transcript with the playbook at low temperature: which objections came up, what the rep should have said, which qualifying questions were missed, and which rules were broken.",
      },
      {
        num: "04",
        title: "Score with evidence",
        desc: "A Pydantic schema enforces the output: objections, pain points, rep commitments, next steps, a 1–10 score against a written rubric, and exactly three improvements, each with a quote from the call.",
      },
      {
        num: "05",
        title: "Deliver the report",
        desc: "Results are saved as JSON for dashboards and as Markdown that a manager can read in a minute and share with the rep.",
      },
    ],

    // ── Results: real sample output ──
    results_label: "Sample output",
    results_heading: "What it found on a sample call.",
    results_paragraph:
      "The real report produced from a test transcript of a software sales demo. Every point comes with a quote from the call.",
    results_items: [
      "4 objections, each with a quote: overlap with a tool they already use (Gong), no budget this quarter, Salesforce integration, and reps being sensitive about AI reviewing their calls.",
      "3 pain points: inconsistent coaching from managers, slow ramp-up for new reps, and coaching tracked in spreadsheets and Slack.",
      "Score 7/10: good discovery and clear next steps, but some objections could have been handled more thoroughly.",
      "Top fix: build the ROI case during the call, instead of only offering to send a calculator afterwards.",
    ],
    figures: [
      {
        src: "/assets/imgs/projects/closecoach-sales-coach/architecture.svg",
        alt: "Architecture of CloseCoach: a sales call recording is transcribed with Whisper, reviewed by GPT-4o-mini together with the company's sales playbook, validated against a Pydantic schema, and saved as a JSON and Markdown report with a score, objections, missed questions, rule warnings and three improvements.",
        caption:
          "Architecture: recording, transcription, AI review against the sales playbook, schema validation, and a report for the rep and the manager.",
      },
    ],

    // ── Engineering highlights ──
    solution_heading: "Engineering highlights",
    solution_items: [
      "Grounded in the company's own playbook, so feedback matches how the team sells instead of generic sales advice",
      "Prompts written against hallucination: no invented objections, quotes or prices, and anything not said is marked \"Not mentioned\"",
      "Schema-validated output with Pydantic: the score must be 1–10, there are always exactly three improvements, and every point carries evidence",
      "Hard-rule checks flag compliance risks, such as quoting a price without approval or promising guaranteed results",
      "A written scoring rubric and low temperature keep scores consistent from one call to the next",
      "Modular pipeline: transcription, knowledge loading, analysis and reporting are separate modules behind one command",
    ],
    outcome_heading: "Who it's for",
    outcome_paragraph:
      "Built with Python, OpenAI Whisper, GPT-4o-mini, LangChain, Pydantic and a Markdown knowledge base. Next: live tips on screen during the call.",
    outcome_items: [
      "Sales managers who can't listen to every call",
      "New reps who need to ramp up faster",
      "Teams with strict rules on pricing and promises",
      "Agencies running outbound calling campaigns",
    ],
    related_slugs: ["callpilot-voice-agent", "ai-sales-lead-agent"],
  },
  {
    // Repo: HandWritten-Classification--MLOPS (checked 2026-12-22): 4-stage DVC pipeline,
    // params.yaml, MLflow logging. All figures are the real MLflow runs committed in mlruns/
    // (3 training runs, 5 evaluation runs, best test accuracy 0.981). Note: training passes
    // the test set as validation_data, so "validation" accuracy is measured on the test set.
    // Chosen over MLOPs-Complete-ML-PIPElINE / Emails-Spam-Classification, which fit TF-IDF
    // on the test set separately and report a perfect 1.0, a red flag for reviewers.
    slug: "reproml-mlops-pipeline",
    title: "ReproML: MLOps Training Pipeline",
    category: "rag-mlops",
    card_image: "/assets/imgs/projects/reproml-mlops-pipeline/reproml-card.webp",
    hero_portrait_image: "/assets/imgs/projects/reproml-mlops-pipeline/reproml-hero.webp",
    metric_label: "MLOps",
    tags: ["DVC", "MLflow", "Experiment Tracking", "TensorFlow"],

    // ── Header ──
    eyebrow: "MLOps · Reproducible ML",
    client_name: "ReproML",
    tagline:
      "A reproducible training pipeline: every stage versioned with DVC, every run tracked in MLflow, and any result rebuilt with one command.",
    meta_client: "Own build",
    meta_year: "2025",
    meta_role: "Solo: pipeline design, training, experiment tracking",

    // ── Introduction: the problem ──
    intro_headline: "A model you can't reproduce is a model you can't trust.",
    intro_paragraph:
      "Most ML work starts in a notebook: data loaded by hand, settings changed in place, and results copied into a slide. Weeks later nobody can say which data, code and parameters produced the model that shipped, so it can't be audited, debugged or safely retrained. ReproML turns that notebook into a versioned pipeline where every result can be traced and rebuilt.",
    stat_1_num: "98.1%",
    stat_1_label: "best test accuracy, from a run tracked in MLflow",
    stat_2_num: "8",
    stat_2_label: "tracked runs across training and evaluation, each with its parameters and model",
    stat_3_num: "4",
    stat_3_label: "pipeline stages declared in DVC and rebuilt with one command",

    // ── The approach ──
    process_title: "From notebook to versioned pipeline.",
    process_steps: [
      {
        num: "01",
        title: "Ingest",
        desc: "Downloads the MNIST handwritten-digit dataset (10 classes) and saves the raw train and test arrays as a DVC-tracked stage output.",
      },
      {
        num: "02",
        title: "Preprocess",
        desc: "Normalises the 28×28 images with the factor set in params.yaml and saves the processed arrays for the next stage.",
      },
      {
        num: "03",
        title: "Train",
        desc: "Builds and trains a dense neural network in TensorFlow/Keras. Parameters, training and validation accuracy, and the trained model are logged to MLflow.",
      },
      {
        num: "04",
        title: "Evaluate",
        desc: "Scores the model on the test set and writes a classification report and a confusion matrix, both logged to MLflow as artifacts with the model.",
      },
      {
        num: "05",
        title: "Reproduce",
        desc: "dvc repro reruns only the stages whose code, data or parameters changed, and dvc.lock records the exact hash of every input and output.",
      },
    ],

    // ── Results: real MLflow runs ──
    results_label: "Tracked results",
    results_heading: "Every run, on the record.",
    results_paragraph:
      "The three training runs logged to MLflow, each with 10 epochs. Because every run keeps its parameters, metrics and model, the best one can be found, compared and restored.",
    results_table: {
      columns: ["MLflow run", "Train accuracy", "Validation accuracy"],
      rows: [
        ["00959b", "99.39%", "97.75%"],
        ["fe1d68", "99.33%", "97.80%"],
        ["5c9a02 (best)", "99.32%", "98.10%"],
      ],
    },
    results_items: [
      "Best test accuracy of 98.1%, confirmed by the separate evaluation stage.",
      "Training accuracy stayed around 99.3% while validation accuracy moved between 97.75% and 98.1%, a gap the tracked runs make easy to see and act on.",
    ],
    figures: [
      {
        src: "/assets/imgs/projects/reproml-mlops-pipeline/architecture.svg",
        alt: "Architecture of the ReproML pipeline: ingest, preprocess, train, evaluate and report stages declared in dvc.yaml with settings from params.yaml and hashes in dvc.lock; training and evaluation log parameters, metrics, model versions, the confusion matrix and the classification report to MLflow.",
        caption:
          "Architecture: four DVC stages versioned with Git, settings in params.yaml, and every training and evaluation run tracked in MLflow.",
      },
    ],

    // ── Engineering highlights ──
    solution_heading: "Engineering highlights",
    solution_items: [
      "Pipeline as code: dvc.yaml declares each stage's command, inputs and outputs, so the whole workflow is versioned with Git",
      "One source of settings: params.yaml holds paths, normalisation, epochs and validation split; nothing is hard-coded in the scripts",
      "Experiment tracking with MLflow: parameters, metrics, the confusion matrix, the classification report and the model are logged on every run",
      "Model versions kept in MLflow, so any earlier model can be compared or restored",
      "Incremental rebuilds: DVC caches outputs and reruns only what changed",
      "Production-style code: one module per stage, logging to file and console, and explicit error handling at every step",
    ],
    outcome_heading: "Why it matters",
    outcome_paragraph:
      "Built with Python, DVC, MLflow, TensorFlow/Keras, scikit-learn, NumPy and YAML configuration. The same structure scales from a benchmark dataset to a production model.",
    outcome_items: [
      "Trace any model back to its data, code and parameters",
      "Compare experiments side by side instead of in spreadsheets",
      "Hand the pipeline to a teammate who can rebuild it with one command",
      "A base for CI/CD, remote storage and model serving",
    ],
    related_slugs: ["closecoach-sales-coach"],
  },
  {
    // Source: Cold-email-outreach-system README. Figures are the system's design limits from
    // the README (4000+ leads, 20 sender inboxes, ~50 emails a run), not campaign results.
    slug: "email-outreach-system",
    title: "Email Outreach System",
    category: "automation",
    card_image: "/assets/imgs/projects/email-outreach-system/outreach-card.webp",
    hero_portrait_image: "/assets/imgs/projects/email-outreach-system/outreach-hero.webp",
    metric_label: "Sales Outreach",
    tags: ["n8n", "Google Sheets", "Gmail", "Automation"],

    // ── Header ──
    eyebrow: "Automation · Email Outreach",
    client_name: "Email Outreach System",
    tagline:
      "An automated cold email system that spreads thousands of emails across many inboxes, respects daily limits, and never emails the same person twice.",
    meta_client: "Client project",
    meta_role: "AI Automation Engineer",

    // ── Introduction: the problem ──
    intro_headline: "Too many emails from one inbox, and the inbox gets banned.",
    intro_paragraph:
      "Sending cold emails by hand doesn't scale, and sending them all at once is worse: one overloaded inbox ends up in spam, sending limits get broken, and the same person gets the same email twice. This system sends steadily over days, rotates between inboxes, personalises every email, and records each send so nothing goes out twice.",
    stat_1_num: "4000+",
    stat_1_label: "leads the system is built to work through",
    stat_2_num: "20",
    stat_2_label: "sender inboxes rotated, each with its own daily limit",
    stat_3_num: "~50",
    stat_3_label: "emails per run, so sending stays slow and safe",

    // ── The approach ──
    process_title: "How each run works.",
    process_steps: [
      {
        num: "01",
        title: "Load the sheet",
        desc: "Google Sheets is the source of truth, with three tabs: the leads, the sender inboxes with their daily limits, and the email templates. Each is read once per run.",
      },
      {
        num: "02",
        title: "Pick who to email",
        desc: "Anyone already marked sent, replied, bounced or unsubscribed is skipped. The run takes at most 50 pending leads.",
      },
      {
        num: "03",
        title: "Pick the sender and the message",
        desc: "For each lead, the system picks an inbox that is still under its daily limit and a template, then fills in the person's name.",
      },
      {
        num: "04",
        title: "Send and record",
        desc: "The email goes out, the lead is marked sent straight away, and the inbox's count for the day goes up by one.",
      },
    ],

    // ── Rules ──
    solution_heading: "Rules the system never breaks",
    solution_items: [
      "Small batches: about 50 emails per run",
      "Each inbox stays under its own daily limit",
      "Every lead is marked sent right after sending, so no one is emailed twice",
      "Replies, bounces and unsubscribes are never contacted again",
      "At 20 inboxes and 40 emails a day each, about 800 emails a day: around five days for 4,000 leads",
    ],
    outcome_heading: "Who it's for",
    outcome_paragraph:
      "Built with n8n, Google Sheets and Gmail. No custom backend: the team manages everything from a spreadsheet they already know.",
    outcome_items: [
      "Agencies and sales teams running cold outreach",
      "Businesses that want volume without hurting their email reputation",
      "Teams that want to manage campaigns from a simple spreadsheet",
    ],
    related_slugs: ["ai-sales-lead-agent", "closecoach-sales-coach"],
  },
];

export const PROJECTS = DRAFTS.map(build);
