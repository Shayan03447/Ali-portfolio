// ── Site-wide contact details ─────────────────────────────────────────────
// Change them here once: the header, footer, contact page, portfolio page and the
// contact form (which emails messages to EMAIL through FormSubmit) all read from this file.

export const CONTACT = {
  name: "Ali Haider",
  role: "AI Automation Engineer",
  email: "alijutt62995@gmail.com",
  phone: "+923106132743",
};

export const emailHref = `mailto:${CONTACT.email}`;
export const phoneHref = `tel:${CONTACT.phone.replace(/[^\d+]/g, "")}`;
