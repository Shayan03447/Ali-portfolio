import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";

// Home 5 Section 6 - Experience

const ARROW_CIRCLE_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="15" viewBox="0 0 16 15" fill="none">
        <path
            d="M0.0001297 8.99993L0 3.00407e-05L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.0001297 8.99993Z"
            fill="currentColor"
        />
    </svg>
);

const PLUS_ICON = (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="11" viewBox="0 0 12 11" fill="none">
        <path d="M4.512 10.8V0H6.984V10.8H4.512ZM0 6.6V4.2H11.52V6.6H0Z" fill="currentColor" />
    </svg>
);

const JOURNEY_ITEMS = [
    {
        date: "July 2026 – Present",
        title: "Generative AI Intern",
        company: "CodeAlpha",
        desc: "Engineered an end-to-end RAG pipeline for document Q&A (LangChain, Hugging Face), with a Streamlit upload interface and Docker deployment.",
    },
    {
        date: "January 2026 – June 2026",
        title: "Machine Learning Intern",
        company: "Arch Technologies",
        desc: "Built reproducible ML pipelines with DVC, AWS S3 and GitHub Actions CI/CD, with versioned data and tracked experiments for classification and regression models.",
    },
];

export default function Section6() {
    return (
        <div className="sec-6-home-5 block-journey pt-120 pb-120 bg-neutral-900 changeless">
            <div className="container">
                <div className="row g-4 align-items-end pb-60">
                    <div className="col-xxl-7 col-lg-9">
                        <h2 className="h3 fw-bold text-white reveal-text">
                            <RevealText>Experience</RevealText>
                        </h2>
                        <p className="text-white fz-font-lg m-0">
                            The roles where I learned to build AI <br />
                            that does real work for businesses.
                        </p>
                    </div>
                    <div className="col-lg-3 ms-lg-auto d-flex justify-content-lg-end">
                        <div
                            className="at-btn-group at_fade_anim"
                            data-delay=".4"
                            data-fade-from="bottom"
                        >
                            <Link className="at-btn-circle bg-neutral-700" to="/contact-2" tabIndex={-1} aria-hidden="true">
                                {ARROW_CIRCLE_SVG}
                            </Link>
                            <Link className="at-btn z-index-1 bg-neutral-700" to="/contact-2">
                                Book a Free Call
                            </Link>
                            <Link className="at-btn-circle bg-neutral-700" to="/contact-2" tabIndex={-1} aria-hidden="true">
                                {ARROW_CIRCLE_SVG}
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="row g-4">
                    <div className="col-xxl-4 col-lg-5">
                        <div className="alt-portfolio-item mb-30 at-hover-item">
                            <Link to="/contact-2" className="alt-portfolio-thumb mb-15 p-relative fix d-block">
                                <img
                                    className="w-100 scale-img-from-to"
                                    data-value-1="1.5"
                                    data-value-2="1"
                                    src="/assets/imgs/ali/ali-card.webp"
                                    alt="Ali Haider"
                                    width={550}
                                    height={540} loading="lazy" />
                                <div className="alt-portfolio-btn">
                                    <div className="content">
                                        <span className="bg-transparent text-uppercase border px-3 py-1 rounded-pill text-white fz-font-label">
                                            full product builds
                                        </span>
                                        <h3 className="fw-400 fz-font-3xl text-white mb-0 mt-20">
                                            From idea to a working AI product
                                        </h3>
                                        <p className="text-white fz-font-md mb-0 mt-10 text-truncate-2 des">
                                            I handle the full build: data, AI logic, the screen your users click, deployment, and support after launch.
                                        </p>
                                    </div>
                                </div>
                            </Link>
                            <div className="alt-portfolio-content d-flex justify-content-between align-items-center bg-neutral-700">
                                <h3 className="h5 alt-portfolio-title mb-0">
                                    <Link to="/contact-2" className="common-underline text-white">
                                        Ali Haider
                                    </Link>
                                </h3>
                                <span className="alt-portfolio-plus text-white">{PLUS_ICON}</span>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-7 ms-auto pt-80">
                        <ul className="journey-list" role="list">
                            {JOURNEY_ITEMS.map((item, i) => (
                                <li key={i} className="journey-list__item scroll-move-up">
                                    <span className="journey-list__date">{item.date}</span>
                                    <div className="journey-list__body">
                                        <h3 className="journey-list__title neutral-0">
                                            {item.title}
                                            <span className="journey-list__company d-block">{item.company}</span>
                                        </h3>
                                        <p className="journey-list__desc">{item.desc}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}
