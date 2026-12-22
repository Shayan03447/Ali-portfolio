# Ali Haider – AI Automation Engineer

Portfolio of Ali Haider, an AI automation engineer working with small businesses and clients worldwide.

I build AI agents and workflow automations that answer customers, book appointments, follow up on leads and take repetitive work off small teams.

## What's on the site

- **Portfolio:** AI automation projects, each with a page explaining what it does
- **Case studies:** nine write-ups covering the problem, the approach, the stack and the results, including:
  - a multi-salon AI booking assistant
  - an influencer matching engine
  - an LLM cost optimization framework
  - outbound AI calling
  - an HR automation system
  - a RAG research explorer
  - an e-commerce scraper
  - a facial emotion recognition model
- **Blog:** notes on RAG, AI agents and automation
- **Contact:** a form that emails me directly

## Tech

- React 19, TypeScript and Vite
- React Router
- GSAP for the scroll and text animations
- Bootstrap for the layout grid

All content (projects, case studies, blog posts) lives in plain TypeScript files in `src/content/`, so there is no database or backend to run.

## Run it locally

```bash
npm install
npm run dev      # development server on http://localhost:5173
npm run build    # production build in dist/
```

## Add a case study or project

1. Add an entry to `src/content/caseStudies.ts` or `src/content/projects.ts`, following the existing ones.
2. Put the card and hero images in `public/assets/imgs/case-studies/`.
3. Run `npm run build` to check it, then push. The new page appears at `/case-studies/<slug>`.

## Contact

Contact details live in `src/content/site.ts` and appear across the site from there.

The visual design is based on a licensed GSAP portfolio template, customised and rebuilt around my own work.
