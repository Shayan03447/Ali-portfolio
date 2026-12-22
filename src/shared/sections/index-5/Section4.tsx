import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";
import PortfolioCard4 from "@/shared/cards/PortfolioCard4";

// Home 5 Section 4 - Deployed systems / Selected work

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const ARROW_CIRCLE_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="15" viewBox="0 0 16 15" fill="none">
        <path
            d="M0.0001297 8.99993L0 3.00407e-05L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.0001297 8.99993Z"
            fill="currentColor"
        />
    </svg>
);

// Selected work on the home page. Earlier notes:
// the strongest projects for range (voice AI, responsible AI, sales automation, data-driven
// agent design, MLOps), then the RAG project and the sales lead agent. Email outreach and the
// support agent stay on the Portfolio page. Figures must match the project pages; whole
// numbers only, because the counter animates in integer steps. Card images are the "-home"
// versions without decorations, so they don't clash with the figure overlay.
const CARDS = [
    {
        img: "/assets/imgs/projects/callpilot-voice-agent/callpilot-home.webp",
        alt: "CallPilot voice pipeline: caller, speech to text, AI agent and voice reply",
        metricPrefix: "",
        metricValue: null, // no usage figures: label only
        metricSuffix: "",
        metricLabel: "Real-time voice AI",
        tags: ["Twilio", "FastAPI + WebSockets", "Whisper + ElevenLabs", "LLM Tool Calling"],
        title: "CallPilot: AI Voice Agent",
        linkText: "SEE HOW IT WORKS",
        href: "/portfolio-details-3/callpilot-voice-agent",
    },
    {
        img: "/assets/imgs/projects/medguard-healthcare-agent/medguard-home.webp",
        alt: "MedGuard guardrails: safety filter, PII redaction, human approval and output check",
        metricPrefix: "",
        metricValue: 4, // guardrail layers, as on the project page
        metricSuffix: "",
        metricLabel: "guardrail layers · responsible AI",
        tags: ["LangGraph", "Guardrails", "Human-in-the-Loop", "PII Redaction"],
        title: "MedGuard: Healthcare Agent",
        linkText: "SEE HOW IT WORKS",
        href: "/portfolio-details-3/medguard-healthcare-agent",
    },
    {
        img: "/assets/imgs/projects/closecoach-sales-coach/closecoach-home.webp",
        alt: "CloseCoach pipeline: recording, transcript, AI review and scorecard",
        metricPrefix: "",
        metricValue: null, // the sample-call results are on the project page
        metricSuffix: "",
        metricLabel: "Sales coaching AI",
        tags: ["OpenAI Whisper", "LangChain", "Structured Output", "Pydantic"],
        title: "CloseCoach: Sales Call Coach",
        linkText: "SEE HOW IT WORKS",
        href: "/portfolio-details-3/closecoach-sales-coach",
    },
    {
        img: "/assets/imgs/projects/ai-sales-lead-agent/sales-home.webp",
        alt: "AI Sales Lead Agent",
        metricPrefix: "",
        metricValue: null, // no verified figure yet: label only
        metricSuffix: "",
        metricLabel: "Lead Generation",
        tags: ["n8n", "OpenAI", "Next.js Dashboard", "PostgreSQL"],
        title: "AI Sales Lead Agent",
        linkText: "SEE HOW IT WORKS",
        href: "/portfolio-details-3/ai-sales-lead-agent",
    },
    {
        img: "/assets/imgs/projects/ai-support-agent/support-home.webp",
        alt: "AI Support Agent for Social DMs",
        metricPrefix: "",
        metricValue: null, // no usage figures: label only
        metricSuffix: "",
        metricLabel: "Customer support · 24/7",
        tags: ["LangGraph", "FastAPI", "Instagram + Facebook", "CRM Integration"],
        title: "AI Support Agent for Social DMs",
        linkText: "SEE HOW IT WORKS",
        href: "/portfolio-details-3/ai-support-agent-social-dms",
    },
    {
        img: "/assets/imgs/projects/email-outreach-system/outreach-home.webp",
        alt: "Email Outreach System",
        metricPrefix: "",
        metricValue: 20, // sender inboxes, as on the project page
        metricSuffix: "",
        metricLabel: "sender inboxes rotated",
        tags: ["n8n", "Google Sheets", "Gmail", "Automation"],
        title: "Email Outreach System",
        linkText: "SEE HOW IT WORKS",
        href: "/portfolio-details-3/email-outreach-system",
    },
];

export default function Section4() {
    return (
        <div className="bg-neutral-50">
            <div className="container-2200">
                <section className="sec-4-home-5 pt-100 pb-100 rounded-5 mx-lg-3 mx-2 fix p-relative bg-neutral-0">
                    <div className="container">
                        <div className="row g-4 align-items-end">
                            <div className="col-lg-7">
                                <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
                                    <span className="text-uppercase">
                                        <span className="text-1">REAL PROJECTS</span>
                                        <span className="text-2">REAL PROJECTS</span>
                                    </span>
                                    <i>
                                        {ARROW_SVG}
                                        {ARROW_SVG}
                                    </i>
                                </span>
                                <h2 className="reveal-text mb-0">
                                    <RevealText>Selected work</RevealText>
                                </h2>
                            </div>
                            <div className="col-lg-3 ms-auto d-flex justify-content-lg-end">
                                <div
                                    className="at-btn-group at_fade_anim"
                                    data-delay=".4"
                                    data-fade-from="bottom"
                                >
                                    <Link className="at-btn-circle" to="/portfolio-3" tabIndex={-1} aria-hidden="true">
                                        {ARROW_CIRCLE_SVG}
                                    </Link>
                                    <Link className="at-btn z-index-1" to="/portfolio-3">
                                        View all projects
                                    </Link>
                                    <Link className="at-btn-circle" to="/portfolio-3" tabIndex={-1} aria-hidden="true">
                                        {ARROW_CIRCLE_SVG}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="container pt-70">
                        <div className="row g-4">
                            {CARDS.map((card, i) => (
                                <div key={i} className="col-lg-6">
                                    <PortfolioCard4 {...card} />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
