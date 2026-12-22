import { Link } from "react-router-dom";
import { listCaseStudies, listProjects } from "@/lib/content";
import HeroDemo from "@/shared/sections/index-5/HeroDemo";
import { CONTACT, LINKEDIN_PATH } from "@/content/site";
// Home 5 Section 1 - Hero

const ARROW_CIRCLE_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="15" viewBox="0 0 16 15" fill="none">
        <path
            d="M0.0001297 8.99993L0 3.00407e-05L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.0001297 8.99993Z"
            fill="currentColor"
        />
    </svg>
);

const DIAMOND_ICON = (
    <svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 38 38" fill="none">
        <path
            d="M19.3621 35.41C20.3107 28.6345 20.785 25.2468 23.0159 23.0158C25.2469 20.7848 28.6347 20.3105 35.4102 19.362L37.9991 18.9995L35.4102 18.6371C28.6347 17.6885 25.2469 17.2142 23.0159 14.9832C20.785 12.7522 20.3107 9.36449 19.3621 2.58901L18.9996 -4.5973e-05L18.6372 2.58898C17.6886 9.36447 17.2143 12.7522 14.9833 14.9832C12.7524 17.2142 9.36462 17.6885 2.58913 18.637L0 18.9995L2.58912 19.362C9.36461 20.3106 12.7524 20.7848 14.9833 23.0158C17.2143 25.2468 17.6886 28.6345 18.6372 35.41L18.9996 37.9991L19.3621 35.41Z"
            fill="currentColor"
        />
    </svg>
);

export default function Section1() {
    const gridColumns = 7;
    const isCenterColumn = (i: number) => i === 3;

    return (
        <div className="bg-neutral-50">
            <div className="container-2200 pt-140 p-relative z-0">
                {/* Background grid */}
                <div className="position-absolute w-100 h-100 d-grid top-0 md:grid-cols-7 gap-0 z-n1 opacity-10">
                    {Array.from({ length: gridColumns }, (_, i) => (
                        <div
                            key={i}
                            className={
                                isCenterColumn(i)
                                    ? "position-relative h-100 border-r border-dark/01 md:border-none"
                                    : "position-relative h-100 overflow-hidden d-md-block border-dark/01"
                            }
                        >
                            <div className="absolute bottom-0 left-0 right-0 border-white/10" />
                            {isCenterColumn(i) && (
                                <div
                                    className="absolute top-[20%] left-0 right-0 h-[30%] bg-gradient-to-b from-white/5 to-transparent pointer-events-none"
                                    aria-hidden
                                />
                            )}
                        </div>
                    ))}
                </div>

                <div className="sec-1-home-5 bg-cover mt-30 pb-lg-0 pb-4">
                    <div className="container">
                        <div className="row align-items-center">
                            {/* Left (desktop) / second (phone): the pitch line and the live example. */}
                            <div className="hero-left col-lg-3 mx-lg-auto col-md-6 pt-4 pt-md-0 z-index-2 order-2 order-lg-1">
                                <p className="fz-18 neutral-900 fw-600 mb-30 d-none d-lg-block">
                                    Tell me where your team loses time. I build the AI automation that takes it off their hands, and keep it running after launch.
                                </p>
                                <HeroDemo />
                            </div>

                            {/* Portrait between the two text columns; on smaller screens it closes the hero. */}
                            <div className="col-lg-4 mx-lg-auto align-self-end order-3 order-lg-2 text-center pt-4 pt-lg-0">
                                <img
                                    src="/assets/imgs/ali/ali-hero.webp"
                                    srcSet="/assets/imgs/ali/ali-hero-600.webp 600w, /assets/imgs/ali/ali-hero.webp 900w"
                                    sizes="(min-width: 992px) 440px, min(440px, 90vw)"
                                    alt="Ali Haider"
                                    width={900}
                                    height={935}
                                    className="d-block mx-auto"
                                    style={{ width: "100%", maxWidth: 440, height: "auto", aspectRatio: "900 / 935" }}
                                    fetchPriority="high" />
                            </div>

                            {/* Name, role and pitch: first on every screen size. */}
                            <div className="col-lg-3 col-md-6 mx-lg-auto z-index-2 order-1 order-lg-3">
                                <div className="icon mb-30">{DIAMOND_ICON}</div>
                                {/* The page's main heading; the h4 class keeps its original size. */}
                                <h1 className="h4 fw-bold mb-1">I&apos;m Ali Haider</h1>
                                {/* Role line: what he does, stated once, right under the name. */}
                                <p className="neutral-900 fw-600 mb-3">AI Automation Engineer · Remote, worldwide</p>
                                <p className="fz-lg neutral-900 fw-600">
                                    I help small businesses automate the work that eats their day: answering customer messages, booking appointments, following up on leads and handling repetitive admin, with AI agents and workflows built around how you already work.
                                </p>
                                {/* Proof line: both counts are read from the content files. */}
                                <p className="neutral-500 fw-500 mb-30">{listProjects().length} projects · {listCaseStudies().length} case studies</p>
                                {/* No scroll fade here: these are on the first screen and must never wait to appear. */}
                                <div className="d-flex flex-column align-items-start gap-3">
                                    <div className="at-btn-group at-btn-group-transparent">
                                        <Link className="at-btn-circle" to="/portfolio-3" tabIndex={-1} aria-hidden="true">
                                            {ARROW_CIRCLE_SVG}
                                        </Link>
                                        <Link className="at-btn z-index-1" to="/portfolio-3">
                                            See my work
                                        </Link>
                                        <Link className="at-btn-circle" to="/portfolio-3" tabIndex={-1} aria-hidden="true">
                                            {ARROW_CIRCLE_SVG}
                                        </Link>
                                    </div>
                                    <div className="d-flex flex-wrap align-items-center column-gap-4 row-gap-2">
                                    <Link to="/contact-2" className="neutral-900 fw-600 text-decoration-underline py-2">
                                        Contact me
                                    </Link>
                                    <a
                                        href={CONTACT.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="d-inline-flex align-items-center gap-2 neutral-900 fw-600 py-2"
                                        aria-label="LinkedIn profile (opens in a new tab)"
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="#0A66C2" aria-hidden="true">
                                            <path d={LINKEDIN_PATH} />
                                        </svg>
                                        LinkedIn
                                    </a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
