import { Link } from "react-router-dom";
import RevealText from "@/shared/effects/RevealText";
import PortfolioCard4 from "@/shared/cards/PortfolioCard4";
import { detailPath, type CaseStudy } from "@/lib/content";
import { CASE_STUDIES } from "@/content/caseStudies";

// Home 5 - Case studies (last section, after the testimonials). Cards come from src/content/caseStudies.ts
// and open the full case study page.

const ARROW_CIRCLE_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="15" viewBox="0 0 16 15" fill="none">
        <path
            d="M0.0001297 8.99993L0 3.00407e-05L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.0001297 8.99993Z"
            fill="currentColor"
        />
    </svg>
);

const HOME_LIMIT = 4;

// The card's big number. Uses `metric_value` + `metric_label` when set (e.g. "70+"),
// otherwise the first stat that is a plain number (e.g. "699").
function headlineStat(cs: CaseStudy) {
    const parse = (num: string | null | undefined) => num?.match(/^([\d.,]+)([%+]?)$/);
    const own = parse(cs.metric_value);
    if (own) return { value: Number(own[1].replace(/,/g, "")), suffix: own[2], label: cs.metric_label };
    const stats = [
        { num: cs.stat_1_num, label: cs.stat_1_label },
        { num: cs.stat_2_num, label: cs.stat_2_label },
        { num: cs.stat_3_num, label: cs.stat_3_label },
    ];
    for (const s of stats) {
        const m = parse(s.num);
        if (m) return { value: Number(m[1].replace(/,/g, "")), suffix: m[2], label: s.label ?? "" };
    }
    return { value: 0, suffix: "", label: cs.metric_label };
}

export default function SectionCaseStudies() {
    // Read straight from the local file so the cards exist before the scroll animations start.
    // Home shows the first HOME_LIMIT; "All case studies" opens the full list.
    const items = [...CASE_STUDIES].sort((a, b) => a.sort_order - b.sort_order).slice(0, HOME_LIMIT);

    if (!items.length) return null;

    return (
        <div className="bg-neutral-50 pt-3">
            <div className="container-2200">
                <section className="sec-4-home-5 pt-100 pb-100 rounded-5 mx-lg-3 mx-2 fix p-relative bg-neutral-0">
                    <div className="container">
                        <div className="row g-4 align-items-end">
                            <div className="col-lg-7">
                                <h2 className="reveal-text mb-0">
                                    <RevealText>Case studies</RevealText>
                                </h2>
                            </div>
                            <div className="col-lg-3 ms-auto d-flex justify-content-lg-end">
                                <div
                                    className="at-btn-group at_fade_anim"
                                    data-delay=".4"
                                    data-fade-from="bottom"
                                >
                                    <Link className="at-btn-circle" to="/case-studies" aria-label="All case studies">
                                        {ARROW_CIRCLE_SVG}
                                    </Link>
                                    <Link className="at-btn z-index-1" to="/case-studies">
                                        All case studies
                                    </Link>
                                    <Link className="at-btn-circle" to="/case-studies" aria-label="All case studies">
                                        {ARROW_CIRCLE_SVG}
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="container pt-70">
                        <div className="row g-4">
                            {items.map((cs) => {
                                const stat = headlineStat(cs);
                                return (
                                    <div key={cs.slug} className="col-lg-6">
                                        <PortfolioCard4
                                            img={cs.card_image}
                                            alt={cs.title}
                                            href={detailPath("case-study", cs.slug)}
                                            metricPrefix=""
                                            metricValue={stat.value}
                                            metricSuffix={stat.suffix}
                                            metricLabel={stat.label}
                                            tags={cs.tags}
                                            title={cs.title}
                                            linkText="READ CASE STUDY"
                                        />
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}
