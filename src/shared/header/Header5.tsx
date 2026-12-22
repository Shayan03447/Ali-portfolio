import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { CONTACT, LINKEDIN_PATH } from "@/content/site";

// LinkedIn button in the header: the blue mark, opens Ali's profile in a new tab.
function LinkedInButton() {
    return (
        <a
            href={CONTACT.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
            title="LinkedIn"
            className="d-inline-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
            style={{ width: 38, height: 38, background: "#0A66C2" }}
        >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
                <path d={LINKEDIN_PATH} />
            </svg>
        </a>
    );
}

const NAV_LINKS = [
    { to: "/", label: "Home" },
    { to: "/portfolio-3", label: "Portfolio" },
    { to: "/case-studies", label: "Case Studies" },
    { to: "/contact-2", label: "Contact" },
];

export default function Header5() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { pathname } = useLocation();

    // Close the phone menu whenever the page changes
    useEffect(() => {
        setMenuOpen(false);
    }, [pathname]);

    return (
        <header className="site-header">
            <div className="container-1136 at-header-spacing bg-neutral-0 rounded-4 mt-3 border-100 mx-xxl-auto mx-lg-3 mx-2 p-relative z-index-10">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-4 col-6">
                            <div className="at-header-logo px-2">
                                <Link to="/">
                                    <span className="as-heading d-block fw-700 fz-24 mb-0">Ali Haider</span>
                                </Link>
                            </div>
                        </div>

                        {/* Tablet and desktop: links in a row */}
                        <div className="col-md-8 d-none d-md-block">
                            <div className="at-main-menu d-flex justify-content-end align-items-center gap-2">
                                <nav aria-label="Main">
                                    <ul className="mb-0 p-0">
                                        {NAV_LINKS.map((item) => (
                                            <li key={item.label}>
                                                <NavLink
                                                    to={item.to}
                                                    end
                                                    className={({ isActive }) =>
                                                        `px-3 px-lg-4${isActive ? " active" : ""}`
                                                    }
                                                >
                                                    <span className="at-link-swap">
                                                        <span className="text-1">{item.label}</span>
                                                        <span className="text-2">{item.label}</span>
                                                    </span>
                                                </NavLink>
                                            </li>
                                        ))}
                                    </ul>
                                </nav>
                                <LinkedInButton />
                            </div>
                        </div>

                        {/* Phone: menu button */}
                        <div className="col-6 d-md-none d-flex justify-content-end align-items-center gap-2">
                            <LinkedInButton />
                            <button
                                type="button"
                                className="btn border rounded-pill px-3 py-1 fw-500 neutral-900"
                                aria-expanded={menuOpen}
                                aria-controls="mobile-nav"
                                onClick={() => setMenuOpen((v) => !v)}
                            >
                                {menuOpen ? "Close" : "Menu"}
                            </button>
                        </div>
                    </div>

                    {menuOpen && (
                        <nav id="mobile-nav" aria-label="Main" className="d-md-none pt-3 pb-1">
                            <ul className="list-unstyled mb-0 p-0">
                                {NAV_LINKS.map((item) => (
                                    <li key={item.label} className="border-top">
                                        <NavLink
                                            to={item.to}
                                            end
                                            className={({ isActive }) =>
                                                `d-block px-2 py-3 fz-font-lg fw-500 ${isActive ? "neutral-900" : "neutral-500"}`
                                            }
                                        >
                                            {item.label}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    )}
                </div>
            </div>
        </header>
    );
}
