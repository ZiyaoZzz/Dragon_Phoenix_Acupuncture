Dragon Phoenix Acupuncture

Website for a Traditional Chinese Medicine clinic in Kissimmee, Florida.

🌿 Overview

- Responsive, mobile-first design
- Multilingual support (English / Chinese / Spanish)
- Appointment requests via Formspree (emailed to the clinic)
- SEO and AI crawler optimized

🧩 Tech Stack

Frontend

- React + TypeScript
- Tailwind CSS
- i18next
- Vite

🏗 Architecture

A static site with no backend of its own:

- `dragonphoenixacupuncture.com` → GitHub Pages (built and deployed by GitHub Actions), DNS on Cloudflare
- Appointment form → Formspree

🔎 SEO & Search

- `sitemap.xml` with hreflang alternates (generated at build time)
- Separate URLs per language: `/`, `/es/`, `/zh/`
- `robots.txt`
- `llms.txt` for model attribution guidelines (generated at build time)
- Integrated with Google Search Console

🎨 UI/Design Tooling

Design review during development is assisted by two Claude Code skills:

- [Impeccable](https://github.com/pbakaus/impeccable) — design audit/critique commands and
  anti-pattern detection (`npx impeccable install`)
- [taste-skill](https://github.com/leonxlnx/taste-skill) — design-taste guidance for AI-generated
  UI, including a redesign-existing-projects skill (`npx skills add https://github.com/Leonxlnx/taste-skill`)

These install as local agent-tooling files (`.agents/`, `.claude/skills/`, `.github/skills/`,
`.github/hooks/`, `skills-lock.json`) that are gitignored and not part of the shipped site — they
only affect how AI coding assistants review/generate UI code in this repo, not the built output.
