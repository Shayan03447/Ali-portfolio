import RevealText from "@/shared/effects/RevealText";

// About 3 Section 7 - FAQ

const FAQ_ITEMS = [
    {
        id: "collapseOne",
        num: "1",
        question: "What do you actually build?",
        answer: "AI agents for sales, support and operations, RAG assistants that answer from your own documents, workflow automations, and the custom software around them. Everything is built to cut manual work and keep running after launch.",
        open: true,
    },
    {
        id: "collapseTwo",
        num: "2",
        question: "How long does a typical project take?",
        answer: "It depends on scope. A single workflow automation can be live in 1–2 weeks, while a full AI product usually takes 4–10 weeks, with clear milestones along the way.",
        open: false,
    },
    {
        id: "collapseThree",
        num: "3",
        question: "Do you work with small businesses?",
        answer: "Yes, that's who I build for: clinics, salons, agencies, shops and other teams where a few people handle customers, bookings and admin by hand. The automation fits the tools you already use, so nobody has to learn a new system.",
        open: false,
    },
    {
        id: "collapseFour",
        num: "4",
        question: "What tools and platforms do you work with?",
        answer: "LangChain, LangGraph, CrewAI and Google ADK for agents; n8n for automation; Python, FastAPI, Node.js and Next.js for apps; PostgreSQL, MongoDB and vector databases for data; Docker, AWS and GCP for deployment. I pick the stack that fits each project.",
        open: false,
    },
];

export default function Section7({ classList = "" }: { classList?: string }) {
    return (
        <section className={`sec-7-about py-5 overflow-hidden ${classList ?? ""}`.trim()}>
            <div className="container py-5">
                <div className="row g-5">
                    <div className="col-lg-4">
                        <h2 className="section-title lh-1 reveal-text">
                            <RevealText>
                                Frequently <br />Asked Questions
                            </RevealText>
                        </h2>
                        <p className="h6 as-heading fz-font-lg fw-500">
                            Your questions about my process, services, <br className="d-none d-xxl-block" />and workflow—answered.
                        </p>
                    </div>
                    <div className="col-lg-7 ms-lg-auto">
                        <div className="accordion pt-80" id="accordionExample">
                            {FAQ_ITEMS.map((item) => (
                                <div
                                    key={item.id}
                                    className="at-faq-item bg-neutral-0 border-100 scroll-move-up rounded-4"
                                >
                                    <div className="at-faq-header d-flex gap-2">
                                        <div className="box-number">
                                            <span className="at-faq-number">{item.num}</span>
                                        </div>
                                        <button
                                            className={`at-faq-button${item.open ? "" : " collapsed"}`}
                                            type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target={`#${item.id}`}
                                            aria-expanded={item.open}
                                            aria-controls={item.id}
                                        >
                                            {item.question}
                                        </button>
                                    </div>
                                    <div
                                        id={item.id}
                                        className={`at-faq-collapse collapse${item.open ? " show" : ""}`}
                                        data-bs-parent="#accordionExample"
                                    >
                                        <div className="at-faq-body">
                                            <p>{item.answer}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
