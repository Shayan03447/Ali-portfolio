import { useLayoutEffect, useRef } from "react";

// Hero focal moment: a customer messages after hours and the AI agent books them, played once
// when the card comes into view (styles in main.css under "Hero demo"). Every element keeps its
// space from the start, so nothing shifts while it plays.
//
// The finished conversation is the default: the card is only "armed" (steps hidden) by script,
// before first paint, and only when motion is allowed. So reduced motion, no JavaScript or a
// failed script all show the whole conversation; nothing is ever left hidden.

const CHECK_ICON = (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

export default function HeroDemo() {
    const ref = useRef<HTMLElement>(null);

    useLayoutEffect(() => {
        const el = ref.current;
        if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        if (!("IntersectionObserver" in window)) return;
        el.classList.add("is-armed");
        const io = new IntersectionObserver(
            ([entry]) => {
                if (!entry?.isIntersecting) return;
                el.classList.add("is-playing");
                io.disconnect();
            },
            // Start once a third of the card is on screen: on a phone's first screen about half of it
            // shows, so it plays there instead of waiting as an empty card.
            { threshold: 0.35 },
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <figure ref={ref} className="hero-demo">
            <figcaption className="visually-hidden">
                Example: an AI agent answers an Instagram message at 11:42 PM and books the customer.
            </figcaption>
            <div className="hero-demo__head" aria-hidden="true">
                <span className="hero-demo__channel">Instagram DM</span>
                <span className="hero-demo__time">11:42 PM</span>
            </div>
            <div className="hero-demo__thread">
                <p className="hero-demo__msg hero-demo__msg--in hero-demo__step-1">
                    Hi! Any slots this Friday afternoon?
                </p>
                <div className="hero-demo__slot">
                    <span className="hero-demo__typing" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                    </span>
                    <p className="hero-demo__msg hero-demo__msg--out hero-demo__step-2">
                        Yes, 2:00 or 4:30 PM. Shall I book one for you?
                    </p>
                </div>
                <p className="hero-demo__msg hero-demo__msg--in hero-demo__step-3">4:30 please.</p>
                <p className="hero-demo__done hero-demo__step-4">
                    {CHECK_ICON}
                    Booked by AI · confirmation sent
                </p>
            </div>
        </figure>
    );
}
