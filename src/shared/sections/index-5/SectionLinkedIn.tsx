import { CONTACT, LINKEDIN_PATH } from "@/content/site";

// Home 5 - LinkedIn: a dark band inviting visitors to follow Ali's work and get in touch there.

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

export default function SectionLinkedIn() {
    return (
        <div className="bg-neutral-50 pb-100">
            <div className="container-2200">
                <section
                    className="bg-neutral-900 changeless rounded-5 mx-lg-3 mx-2 py-5 px-4 px-md-5"
                    aria-labelledby="linkedin-heading"
                >
                    <div className="container">
                        <div className="row g-4 align-items-center py-lg-4">
                            <div className="col-lg-7">
                                <div className="d-flex align-items-center gap-3 mb-4">
                                    <span
                                        className="d-inline-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                                        style={{ width: 52, height: 52, background: "#0A66C2" }}
                                    >
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
                                            <path d={LINKEDIN_PATH} />
                                        </svg>
                                    </span>
                                    <span className="text-white fw-600 text-uppercase fz-font-label" style={{ letterSpacing: 1 }}>
                                        LinkedIn
                                    </span>
                                </div>
                                <h2 id="linkedin-heading" className="h3 fw-bold text-white mb-3">
                                    Let&apos;s connect on LinkedIn
                                </h2>
                                <p className="fz-font-lg mb-0" style={{ color: "rgba(255,255,255,0.7)", maxWidth: 560 }}>
                                    Follow along for new automation builds, or send me a message there about a task
                                    your business wants off its plate.
                                </p>
                            </div>
                            <div className="col-lg-5 d-flex flex-column align-items-lg-end gap-3">
                                <a
                                    href={CONTACT.linkedin}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="at-btn bg-neutral-0 text-dark"
                                >
                                    <span>
                                        <span className="text-1">View LinkedIn profile</span>
                                        <span className="text-2">View LinkedIn profile</span>
                                    </span>
                                    <i>
                                        {ARROW_SVG}
                                        {ARROW_SVG}
                                    </i>
                                </a>
                                <span className="fz-font-body" style={{ color: "rgba(255,255,255,0.55)" }}>
                                    {CONTACT.name} · {CONTACT.role}
                                </span>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
