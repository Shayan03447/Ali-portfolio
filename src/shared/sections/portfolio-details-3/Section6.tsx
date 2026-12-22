import { useCaseStudy } from "./CaseStudyContext";

export default function Section6() {
    const { data: cs, loading } = useCaseStudy();
    if (loading || !cs) return loading ? <section className="sec-6-portfolio-details-3 overflow-hidden pt-100 pb-100" /> : null;
    if (!cs.solution_heading && !cs.outcome_heading) return null;

    return (
        <section className="sec-6-portfolio-details-3 overflow-hidden pt-100 pb-100">
            <div className="container">
                <div className="row g-5 sec-6-portfolio-details-3__pair">
                    <div className="col-lg-6 sec-6-portfolio-details-3__col at_fade_anim" data-fade-from="left" data-delay=".1">
                        <h2 className="fz-font-3xl fw-500 neutral-950 mb-30">{cs.solution_heading}</h2>
                        {cs.solution_paragraph && <p className="measure fz-font-md neutral-500 mb-30">{cs.solution_paragraph}</p>}
                        <ul className="sec-6-portfolio-details-3__list ps-0 mb-0">
                            {cs.solution_items.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                    </div>
                    <div className="col-lg-6 sec-6-portfolio-details-3__col sec-6-portfolio-details-3__col--right at_fade_anim" data-fade-from="right" data-delay=".2">
                        <h2 className="fz-font-3xl fw-500 neutral-950 mb-30">{cs.outcome_heading}</h2>
                        <p className="measure fz-font-md neutral-500 mb-30">{cs.outcome_paragraph}</p>
                        <ul className="sec-6-portfolio-details-3__list ps-0 mb-0">
                            {cs.outcome_items.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
