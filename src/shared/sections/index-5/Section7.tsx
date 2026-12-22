import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";
import { CONTACT, emailHref, phoneHref } from "@/content/site";

// Home 5 Section 7 - Testimonials

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

type TestimonialItem = {
    name: string;
    roleLine: string;
    avatar: string;
    quote: string;
    /** If true: header (name +) on top, then body. If false: body first, then header. */
    headerFirst: boolean;
    orderClass: string;
};

// Internship reviews of Ali Haider. Paste each company's own words into `quote` (wrapped in
// "..."), cut with an ellipsis only. A card with an empty quote is not shown.
const TESTIMONIALS: TestimonialItem[] = [
    {
        name: "Arch Technologies",
        roleLine: "Machine Learning Internship\nArch Technologies",
        avatar: "/assets/imgs/logos/arch-technologies.png",
        quote: "",
        headerFirst: true,
        orderClass: "order-1",
    },
    {
        name: "CodeAlpha",
        roleLine: "Generative AI Internship\nCodeAlpha",
        avatar: "/assets/imgs/logos/codealpha.png",
        quote: "",
        headerFirst: false,
        orderClass: "order-2",
    },
].filter((t) => t.quote.trim() !== "");

function TestimonialCard({ item }: { item: TestimonialItem }) {
    const headerBlock = (
        <div className="bg-neutral-0 rounded-4 px-5 py-3">
            <h3 className="h6 d-flex justify-content-between align-items-center mb-0">
                <span>{item.name}</span>
                <span aria-hidden="true">+</span>
            </h3>
        </div>
    );
    // Logo and role sit together, so the company reads as one unit; the quote follows.
    const inner = (
        <>
            <div className="d-flex align-items-center gap-3">
                <div className="sec-2-home-5__avatar-sm flex-shrink-0">
                    <img
                        src={item.avatar}
                        alt={item.name}
                        width={65}
                        height={65}
                        className="img-cover" loading="lazy" />
                </div>
                <div className="h6 as-heading fz-font-md fw-500 mb-0">
                    {/* One block per line: the template hides <br> on phones, which glued "CEO" to the company name. */}
                    {item.roleLine.split("\n").map((line, i) => (
                        <span key={i} className="d-block">{line}</span>
                    ))}
                </div>
            </div>
            <blockquote className="neutral-500 fz-font-lg fw-500 mb-0 mt-30">
                {item.quote}
            </blockquote>
        </>
    );
    const bodyBlock = <div className="bg-neutral-0 rounded-4 p-5 mt-2">{inner}</div>;
    return (
        <div className="hover-unborder">
            {item.headerFirst ? (
                <>
                    {headerBlock}
                    {bodyBlock}
                </>
            ) : (
                <>
                    <div className="bg-neutral-0 rounded-4 p-5 mb-2">{inner}</div>
                    {headerBlock}
                </>
            )}
        </div>
    );
}

export default function Section7() {
    // Until real reviews are added, the section is a call to action instead of an empty grid.
    const hasReviews = TESTIMONIALS.length > 0;
    const label = hasReviews ? "Testimonials" : "Let's talk";
    return (
        <section className="home-5-section-7 p-relative pt-120 pb-100 bg-neutral-50">
            <div className="container">
                <div className="row align-items-end g-4">
                    <div className="col-xxl-5">
                        <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
                            <span className="text-uppercase">
                                <span className="text-1">{label}</span>
                                <span className="text-2">{label}</span>
                            </span>
                            <i>
                                {ARROW_SVG}
                                {ARROW_SVG}
                            </i>
                        </span>
                        <h2 className="reveal-text mb-0">
                            <RevealText>{hasReviews ? "What clients and partners say" : "Got a task your team repeats every day?"}</RevealText>
                        </h2>
                    </div>
                    <div className="col-xxl-5 col-md-8 ms-xxl-auto">
                        <div className="d-flex flex-wrap align-items-center column-gap-5 row-gap-3 justify-content-xxl-end">
                            <div>
                                <div className="h6 as-heading fw-600">
                                    <a href={phoneHref}>{CONTACT.phone}</a>
                                </div>
                                <div className="h6 as-heading fw-600">
                                    <a href={emailHref}>{CONTACT.email}</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container pt-80">
                <div className="row g-2">
                    {TESTIMONIALS.map((item, i) => (
                        <div
                            key={i}
                            className={`col-lg-4 col-md-6 col-12 ${item.orderClass}`}
                        >
                            <TestimonialCard item={item} />
                        </div>
                    ))}
                    {!hasReviews && (
                        <div className="col-lg-8 col-12 order-1">
                            <div className="bg-neutral-0 rounded-4 p-4 p-md-5 h-100 d-flex flex-column justify-content-between gap-4">
                                <div>
                                    <p className="h4 fw-500 neutral-900 mb-3" style={{ maxWidth: 620 }}>
                                        Tell me what it is. In a free call I&apos;ll show you what can be automated, what it
                                        would cost, and how many hours it gives back.
                                    </p>
                                    <p className="fz-font-lg neutral-500 mb-0" style={{ maxWidth: 560 }}>
                                        Customer replies, bookings, lead follow-up, outreach or admin: if your team does it by
                                        hand every day, it&apos;s worth a look. No commitment.
                                    </p>
                                </div>
                                <ul className="list-unstyled d-flex flex-wrap gap-2 mb-0">
                                    {["Free first call", "Clear plan and price", "Support after launch"].map((t) => (
                                        <li key={t} className="border rounded-pill px-3 py-2 neutral-700 fw-500">{t}</li>
                                    ))}
                                </ul>
                                <div>
                                    <Link className="at-btn" to="/contact-2">
                                        <span>
                                            <span className="text-1">Book a free call</span>
                                            <span className="text-2">Book a free call</span>
                                        </span>
                                        <i>
                                            {ARROW_SVG}
                                            {ARROW_SVG}
                                        </i>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )}
                    <div className={`col-lg-4 col-md-6 col-12 ${hasReviews ? "order-3" : "order-2"}`}>
                        <div className="changeless">
                            <div className="team-card">
                                <div className="team-card-image">
                                    <div className="anim-zoomin">
                                        <img
                                            src="/assets/imgs/ali/ali-portrait.webp"
                                            alt="Ali Haider"
                                            width={450}
                                            height={500}
                                            className="img-cover" loading="lazy" />
                                    </div>
                                </div>
                                <div className="team-card-content">
                                    <p className="h6 as-heading team-card-position fz-font-3xl fw-400 m-0 neutral-0">
                                        AI systems built for real business work.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
