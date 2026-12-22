# Ali Haider – AI Automation Engineer

Portfolio website of **Ali Haider**, an AI automation engineer who helps small businesses automate the work that eats their day: answering customer messages, booking appointments, following up on leads and handling repetitive admin, with AI agents and workflows.

- **LinkedIn:** [ali-haider-86050b25a](https://www.linkedin.com/in/ali-haider-86050b25a/)
- **Email:** alijutt62995@gmail.com
- **Live site:** [ali-portfolio-gules.vercel.app](https://ali-portfolio-gules.vercel.app/)

---

## What's on the site

| Page | What it shows |
|---|---|
| **Home** (`/`) | Hero (with a LinkedIn link), how a project works, selected projects, experience, a call to action and case studies |
| **Portfolio** (`/portfolio-3`) | All projects, with filters (AI Agents, Automation, RAG & MLOps) |
| **Project pages** (`/portfolio-details-3/:slug`) | The problem, how the system works step by step, what it handles and who it's for |
| **Case Studies** (`/case-studies`) | Four in-depth write-ups with real figures |
| **Contact** (`/contact-2`) | A form that emails messages straight to Ali, plus email and phone |

**Projects:** CallPilot (AI voice agent), MedGuard (healthcare agent with guardrails), AI Support Agent for Social DMs, AI Sales Lead Agent, CloseCoach (AI sales call coach), Email Outreach System, ReproML (MLOps pipeline).

**Case studies:** AI Outbound Calling Automation, AI Influencer Matching Engine, Salla Product Intelligence Pipeline, AI-Powered HR Automation System.

---

## Tech stack

- **React 19 + TypeScript**, built with **Vite**
- **React Router** for the pages
- **GSAP** for scroll and text animations (turned off for visitors who prefer reduced motion)
- **Bootstrap** grid for layout
- **FormSubmit** for the contact form (no backend needed)
- **Vercel** for hosting

There is no database and no server. All content lives in plain TypeScript files, so the whole site builds into static files.

---

## Run it locally

You need [Node.js](https://nodejs.org/) 20 or newer.

```bash
npm install        # install dependencies (first time only)
npm run dev        # start the dev server on http://localhost:5173
npm run build      # production build into dist/
npm run preview    # preview the production build locally
npm run lint       # check the code with ESLint
```

---

## Editing the content

Everything you'd normally want to change is in `src/content/`:

| File | What it controls |
|---|---|
| `src/content/site.ts` | Name, role, email, phone and LinkedIn link. They are used across the whole site (header, hero, footer, contact page, contact form) |
| `src/content/projects.ts` | Projects on the Portfolio page and their detail pages |
| `src/content/caseStudies.ts` | Case studies |

**To add a project or case study:** copy an existing entry in `projects.ts` or `caseStudies.ts`, change the text, and put its images in `public/assets/imgs/projects/<name>/` or `public/assets/imgs/case-studies/`. The page appears automatically at `/portfolio-details-3/<slug>` or `/case-studies/<slug>`. Fields you leave out are simply not shown.

**Other places with text:**
- Home page sections: `src/shared/sections/index-5/`
- Experience timeline: `src/shared/sections/index-5/Section6.tsx`
- Reviews: `src/shared/sections/index-5/Section7.tsx`. Paste a company's review text into `quote`. Until a review is added, that area shows a "Let's talk" call to action instead.
- Page titles and the search / share description: `index.html` and the `PageMeta` line in each file in `src/pages/`

---

## Project structure

```
├── public/               Static files served as-is (images, fonts, CSS, og-image.jpg)
│   └── assets/imgs/      Portrait (ali/), project and case-study images, logos
├── src/
│   ├── content/          All site content (see "Editing the content")
│   ├── pages/            One file per page
│   ├── shared/
│   │   ├── sections/     The sections each page is built from
│   │   ├── cards/        Project and case-study cards
│   │   ├── header/       Header and navigation
│   │   ├── footer/       Footer
│   │   ├── effects/      GSAP animations
│   │   └── hooks/        Small reusable React hooks
│   ├── lib/content.ts    Reads the content files for the pages
│   └── App.tsx           Routes (which address shows which page)
├── build/siteCss.ts      Build step that bundles and trims the CSS
├── vercel.json           Vercel settings (build, routing, headers, caching)
└── index.html            Page shell, title and link-preview tags
```

---

## Deploying to Vercel

1. Sign in at [vercel.com](https://vercel.com) with the GitHub account that owns this repository.
2. **Add New → Project**, import this repository, and click **Deploy**. Vercel detects Vite. The build settings come from `vercel.json`, so nothing needs changing.
3. After that, **every push to `main` updates the live site automatically**. Pushes to other branches get their own preview links.

What `vercel.json` does:
- **Build:** runs `npm run build` and publishes the `dist/` folder.
- **Rewrites:** sends every address to `index.html`, so pages like `/case-studies` work when opened or refreshed directly (React Router picks the page in the browser).
- **Headers:** basic security headers, and long caching for files that never change (scripts, CSS, images).

**If the site moves to a new domain**, update the address in three places so link previews and search engines follow: the `og:url`, `og:image` and `twitter:image` tags in `index.html`, `public/robots.txt` and `public/sitemap.xml`.

**After the first deploy:**
- Send one test message through the live contact form, then click the confirmation link FormSubmit emails to the inbox. Messages only arrive after that one-time activation.

No environment variables or secrets are needed.

---

## Credits

The visual design is based on a licensed GSAP portfolio template, customised and rebuilt around Ali's work.
