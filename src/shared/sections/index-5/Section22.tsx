import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";

// Home 5 Section 2 - Why work with me

const ARROW_BTN_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="9" height="10" viewBox="0 0 9 10" fill="none">
        <path
            d="M7.15771 2.62632L1.01015 9.24677L0 8.15892L6.14756 1.53846H0.729157V0H8.58628V8.46154H7.15771V2.62632Z"
            fill="#1D1D1D"
        />
    </svg>
);

const QUOTE_ICON_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="27" height="27" viewBox="0 0 27 27" fill="none">
        <path
            d="M6.75 13.5C10.4779 13.5 13.5 10.4779 13.5 6.75C13.5 10.477 16.5207 13.4986 20.2474 13.5C16.5207 13.5014 13.5 16.523 13.5 20.25C13.5 16.5221 10.4779 13.5 6.75 13.5C3.02208 13.5 4.58005e-07 16.5221 2.95052e-07 20.25L0 27L6.75 27C10.4779 27 13.5 23.9779 13.5 20.25C13.5 23.9779 16.5221 27 20.25 27L27 27L27 20.25C27 16.523 23.9794 13.5014 20.2526 13.5C23.9794 13.4986 27 10.477 27 6.75L27 4.54184e-06L20.25 4.83689e-06C16.5221 3.09249e-06 13.5 3.02208 13.5 6.75C13.5 3.02208 10.4779 3.35669e-06 6.75 1.6123e-06L2.36042e-06 0L1.47526e-06 6.75C9.86401e-07 10.4779 3.02208 13.5 6.75 13.5Z"
            fill="currentColor"
        />
    </svg>
);

const HERO_LIST_ITEMS = [
    "AI agents that answer customer messages 24/7",
    "Appointment booking and reminders",
    "Lead capture, follow-ups and WhatsApp / CRM sync",
    "Sales outreach that stays personal at volume",
    "Repetitive admin and data entry, automated",
    "Testing, launch and support after launch",
];

const PROCESS_STEPS = [
    { title: "Free call", desc: "You show me where your team loses time: missed messages, slow follow-ups, manual data entry." },
    { title: "A clear plan", desc: "I map the workflow and tell you what to automate first, what it costs and what it will save." },
    { title: "Build and launch", desc: "I build it around the tools you already use, test it with real cases, then switch it on." },
    { title: "Support after launch", desc: "I watch how it performs and adjust it as your business changes." },
];

// Tools used in the projects on this site, strongest first.
const SKILLS_LIST_ITEMS = [
    { label: "AI agents", tools: "LangGraph, LangChain, CrewAI, Google ADK, Pydantic" },
    { label: "LLMs & RAG", tools: "OpenAI, Groq, Hugging Face, pgvector, Chroma, FAISS" },
    { label: "Voice AI", tools: "Twilio, Whisper, Deepgram, ElevenLabs" },
    { label: "Automation", tools: "n8n, Meta Graph API, webhooks, Playwright" },
    { label: "Backend & UI", tools: "Python, FastAPI, Streamlit, React, Next.js" },
    { label: "Data & hosting", tools: "PostgreSQL, Redis, Google Sheets, Docker" },
];

export default function Section2() {
    return (
        <div className=" bg-neutral-50">
            <div className="container-2200">
                <section className="sec-2-home-5 portfolio-area pt-120 pb-120 rounded-5 mx-lg-3 mx-2 fix bg-neutral-100">
                    <div className="container">
                        <div className="row pb-60 g-2">
                            <div className="col-xxl-10 col-lg-11">
                                <h2 className="h3 fw-bold reveal-text lh-1">
                                    <RevealText>
                                        Faster replies, fewer missed leads, less admin: AI automation built around how
                                        your business already works.
                                    </RevealText>
                                </h2>
                            </div>
                        </div>

                        <div className="row g-3 sec-2-home-5__grid">
                            {/* Column 1 */}
                            <div className="col-xxl-4 col-lg-6">
                                <div className="sec-2-home-5__col p-2 rounded-4 bg-neutral-0">
                                    <div className="sec-2-home-5__card sec-2-home-5__card--hero rounded-4 overflow-hidden rounded-4 p-relative">
                                        {/* Illustration of the automation (a DM becomes a booking). It is dark on its own, so
                                            the template's photo-darkening gradient is not used here. */}
                                        <img
                                            src="/assets/imgs/pages/automation-hero.webp"
                                            alt=""
                                            width={534}
                                            height={376}
                                            className="sec-2-home-5__hero-img" loading="lazy" />
                                        <div className="sec-2-home-5__hero-overlay p-absolute top-0 left-0 w-100 h-100 d-flex flex-column justify-content-between p-4">
                                            <div className="d-flex justify-content-between align-items-start">
                                                <p className="h6 as-heading sec-2-home-5__hero-title text-white fw-bold mb-0">
                                                    AI that does real work <br /> in your business.
                                                </p>
                                            </div>
                                            <div className="d-flex justify-content-between align-items-end flex-wrap gap-2">
                                                <span className="text-white fz-font-body">
                                                    Building AI systems <br /> since 2026
                                                </span>
                                                <Link
                                                    className="at-btn bg-neutral-0 changeless text-dark py-2 px-3 fz-font-body"
                                                    to="/contact-2"
                                                >
                                                    <span>
                                                        <span className="text-1">Let&apos;s build</span>
                                                        <span className="text-2">Let&apos;s build</span>
                                                    </span>
                                                    <i>
                                                        {ARROW_BTN_SVG}
                                                        {ARROW_BTN_SVG}
                                                    </i>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="sec-2-home-5__card sec-2-home-5__card--list p-4 d-flex align-items-start">
                                        <ul className="sec-2-home-5__list list-unstyled mb-0">
                                            {HERO_LIST_ITEMS.map((item, i) => (
                                                <li key={i} className="sec-2-home-5__list-item">
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            {/* Column 2 */}
                            <div className="col-xxl-4 col-lg-6">
                                <div className="sec-2-home-5__col">
                                    <div className="sec-2-home-5__card sec-2-home-5__card--testimonial p-relative rounded-4 bg-neutral-0 p-4 p-md-5 fix">
                                        {/* How a project runs, for business owners deciding whether to start. */}
                                        <span className="neutral-500 small text-uppercase d-block mb-3">How we work together</span>
                                        <ol className="list-unstyled mb-0 d-flex flex-column gap-3">
                                            {PROCESS_STEPS.map((step, i) => (
                                                <li key={step.title} className="d-flex gap-3">
                                                    <span className="fw-700 neutral-900 flex-shrink-0" style={{ width: 28 }}>0{i + 1}</span>
                                                    <span>
                                                        <span className="d-block fw-600 neutral-900 lh-sm mb-1">{step.title}</span>
                                                        <span className="d-block neutral-700 lh-base">{step.desc}</span>
                                                    </span>
                                                </li>
                                            ))}
                                        </ol>
                                        {/* Room for the product picture, which only shows on large screens */}
                                        <div className="d-none d-lg-block" style={{ height: 200 }} />
                                        <div className="sec-2-home-5__product-img-wrap p-absolute bottom-0 end-0 d-none d-lg-block">
                                            <img
                                                src="/assets/imgs/pages/automation-toasts.webp"
                                                alt=""
                                                width={365}
                                                height={210}
                                                className="sec-2-home-5__product-img at_fade_anim"
                                                data-delay=".5"
                                                style={{ width: 365, maxWidth: "100%", height: "auto" }} loading="lazy" />
                                        </div>
                                    </div>
                                    <div className="row g-2 mt-1">
                                        <div className="col-md-6 d-none d-md-block">
                                            <div className="sec-2-home-5__card sec-2-home-5__card--small sec-2-home-5__card--img rounded-4 h-100 fix">
                                                <div className="img">
                                                    <img
                                                        src="/assets/imgs/pages/automation-inbox.webp"
                                                        alt=""
                                                        width={242}
                                                        height={248}
                                                        className="sec-2-home-5__thumb-img at_fade_anim"
                                                        data-delay=".5"
                                                        style={{ width: 242, height: "auto" }} loading="lazy" />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="sec-2-home-5__card sec-2-home-5__card--small sec-2-home-5__card--quote bg-neutral-0 overflow-hidden h-100">
                                                <div className="sec-2-home-5__quote-icon mb-20">{QUOTE_ICON_SVG}</div>
                                                <blockquote className="neutral-900 fz-font-md fw-500 mb-0">
                                                    &quot;Automation should pay for itself. We start with the job that costs
                                                    your team the most hours.&quot;
                                                </blockquote>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Column 3 */}
                            <div className="col-xxl-4 col-12">
                                <div className="sec-2-home-5__col sec-2-home-5__col--three">
                                    <div className="sec-2-home-5__card sec-2-home-5__card--small rounded-4 bg-neutral-0 p-4 p-md-5 p-relative fix">
                                        <div className="pb-80 d-flex flex-column">
                                            <div className="d-flex align-items-center gap-3 mb-3">
                                                <div className="sec-2-home-5__stat">24/7</div>
                                                <span className="neutral-900 fw-semibold lh-sm">
                                                    working for <br /> your business
                                                </span>
                                            </div>
                                            <p className="neutral-700 mb-4">
                                                Your AI agent replies, books and follows up after hours and at weekends,
                                                while your team focuses on the customers in front of them.
                                            </p>
                                            <span className="neutral-500 small text-uppercase mb-2">Tech stack</span>
                                            <ul className="sec-2-home-5__list sec-2-home-5__list--sm list-unstyled mb-0">
                                                {SKILLS_LIST_ITEMS.map((item, i) => (
                                                    <li key={i} className="sec-2-home-5__list-item">
                                                        <span>
                                                            <strong className="fw-700">{item.label}:</strong> {item.tools}
                                                        </span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        <div className="p-absolute bottom-0 end-0">
                                            <img
                                                src="/assets/imgs/pages/automation-tools.webp"
                                                alt=""
                                                width={447}
                                                height={103}
                                                className="at_fade_anim"
                                                style={{ width: 447, maxWidth: "100%", height: "auto" }} loading="lazy" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
