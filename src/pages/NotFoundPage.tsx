import { Link } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import RevealText from "@/shared/effects/RevealText";

const ARROW_UP_LEFT_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13" fill="none">
        <path
            d="M2.00069 3.41421L10.6073 12.0208L12.0215 10.6066L3.41489 2H11.0007V0H0.000694275V11H2.00069V3.41421Z"
            fill="currentColor"
        />
    </svg>
);

export default function NotFoundPage() {
    return (
        <>
            <PageMeta title="Page not found | Ali Haider" noindex />
            <section className="sec-1-404 overflow-hidden pt-150">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-7 pe-lg-5">
                            <h1 className="reveal-text mb-40 fz-ds-1 fw-500 lh-1">
                                <RevealText>Oops! That page can&apos;t be found.</RevealText>
                            </h1>
                            <p className="fw-400 fz-font-3xl neutral-900 mb-40 w-75 lh-sm">
                                This page may have moved or no longer exists. Head back home, or browse my portfolio and case studies.
                            </p>
                            <Link
                                to="/"
                                className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0 border-bottom-900 pb-2"
                            >
                                <i className="icon-arrow-up-left">
                                    {ARROW_UP_LEFT_SVG}
                                    {ARROW_UP_LEFT_SVG}
                                </i>
                                <span className="text-uppercase">
                                    <span className="text-1">Back to home</span>
                                    <span className="text-2">Back to home</span>
                                </span>
                            </Link>
                        </div>
                        <div className="col-lg-5 pt-lg-0 pt-100 d-none d-lg-block">
                            <div className="card_case__studies-avatar fix anim-zoomin">
                                <img
                                    data-speed=".8"
                                    className="img-cover"
                                    src="/assets/imgs/ali/ali-portrait.webp"
                                    alt="Ali Haider"
                                    width={480}
                                    height={600}
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
