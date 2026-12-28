# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

If you're a new contributor using an AI coding agent (Antigravity, Cursor, etc.), also read
`AGENTS.md` — it covers edit scope (keep changes small, no drive-by refactors) and the branch/merge
rules (never push or merge directly into `react-version` or `main`, both of which auto-deploy).

## What this is

Marketing site for Dragon Phoenix Acupuncture, a TCM clinic in Kissimmee, FL. A static React SPA
with no backend of its own. Trilingual (English / Spanish / Chinese).

## Commands

```bash
# Frontend (repo root)
npm run dev       # Vite dev server, http://localhost:5173
npm run build     # tsc -b && vite build -> dist/
npm run lint      # eslint .
npm run preview   # serve the built dist/ locally
```

There is no test suite in this repo. Verify changes with `npm run build` (type errors surface at
build time via `tsc -b`) and `npm run lint`, plus a manual check in the browser for anything visual.

## Architecture

### Hosting and forms

- The site is a static SPA built by Vite, deployed to GitHub Pages at `dragonphoenixacupuncture.com`
  (`.github/workflows/deploy.yml`: on push to `main`, `master`, or `react-version` — `react-version`
  is the actual production branch in practice — publishes `dist/` via the official
  `actions/upload-pages-artifact` + `actions/deploy-pages`, with the repo's Pages "Source" set to
  "GitHub Actions" rather than the older "Deploy from a branch" mode).
- DNS for the domain is on Cloudflare (proxied), pointing at GitHub Pages.
- **Appointment requests** (the form in `src/common/homepageBanner/index.tsx`) submit natively to
  Formspree (the form's `action`), which emails the clinic and keeps a copy in the Formspree
  dashboard. There is no other copy anywhere.
- There used to be an Express backend (`server/`, on Render at `api.dragonphoenixacupuncture.com`)
  with an `/admin` dashboard that kept a second, in-memory copy of appointment requests. Its DNS
  record had stopped existing, so it was doing nothing; it was removed. Recoverable from git history
  if ever needed — but if a real backend is wanted again, it needs persistent storage, not memory.

### Frontend structure

- `src/pages/*.tsx` — one file per page. The page list is `PAGES` in `src/routes.ts`; `src/App.tsx`
  mounts it once per language prefix; `src/main.tsx` only boots (language + first page's code, then render).
- `src/common/<feature>/` — the shared component/content layer. Two flavors coexist under the same
  convention:
  - **Real components**: `header`, `footer`, `ServiceCard`, `doctorCard`, `physicianDetailCard`,
    `sidebar`, `historySection`, `hoursSection`, `homepageBanner`, `brochures`,
    `LanguageSwitcher` — each has an `index.tsx`.
  - **Translation-only namespaces**: `conditionsCard`, `contact`, `gallery` have *no* component —
    just a `translations/` folder. The corresponding page (`ConditionsPage.tsx`, `ContactPage.tsx`,
    `GalleryPage.tsx`) renders inline and pulls copy from that namespace. Don't go looking for a
    `ConditionsCard` component; it doesn't exist by design.
- **Physicians**: `src/common/doctorCard/doctors.ts` lists them (id, photo, photo crop) — that's
  all that isn't language-specific. Every piece of text about a doctor (name, title, office days,
  card blurb, bio, education, experience, memberships) is in
  `src/common/doctorCard/translations/doctors.<lang>.json`, read through `useDoctorText()`. The
  home page cards, physicians page, contact page and gallery all render from these two; nothing
  else holds doctor names or bios.
- **Clinic contact details** (phone, fax, email, address, map/review links, machine-readable
  hours): `src/common/clinic.ts` only. Components use `CLINIC.*`; translation strings use
  `{{phone}}`, `{{fax}}`, `{{email}}`, `{{address}}` (i18next default variables); the sitewide
  JSON-LD in `index.html` and `dist/llms.txt` are generated from it at build time
  (`src/common/seo/siteFiles.ts`, `clinic-site-files` plugin in `vite.config.ts`). The hours'
  human-readable *wording* is per-language copy — `clinic.ts`'s header comment lists the keys.
- `src/assets/` — all images, imported directly into components (Vite fingerprints them on build).

### i18n

Full guide: `src/i18n/README.md`. The short version:

- **The URL is the language**: `/physicians` (English), `/es/physicians`, `/zh/physicians`. Every
  page exists under all three. `LocaleLayout` switches i18n to the URL's language; `useLocale()`
  reads it. The only other input is a first-visit redirect from an English URL for visitors who
  picked (or whose browser is) Spanish/Chinese — `resolveInitialLanguage` in `src/main.tsx`.
- **Internal links**: always `LocalizedLink` / `LocalizedNavigate` (`src/i18n/LocalizedLink.tsx`)
  with an unprefixed path; they add the current language's prefix. ESLint rejects importing
  `Link`/`NavLink`/`Navigate` from `react-router-dom` directly.
- **Translation files**: `<folder>/translations/<namespace>.<lang>.json`, auto-discovered — no
  registration. Each language is its own lazily loaded chunk (`src/i18n/locales/<lang>.ts`) with no
  English fallback loaded alongside it, so `scripts/check-translations.mjs` (the `prebuild` step)
  fails the build if es/zh are missing any key en has.

### SEO / GitHub Pages prerendering

GitHub Pages is a plain static host with no server-side routing. Client-side routes like
`/physicians` only exist as files at build time if something generates them; otherwise a direct
request 404s at the HTTP level even though the SPA would render the right page once JS loads.
`scripts/prerender.mjs` fixes this: it runs automatically after `vite build` (wired up as the
`postbuild` npm script, see `package.json`), boots the built app in headless Chromium (Playwright),
starts at `/`, `/es`, `/zh`, follows every internal link it finds, and writes each page's
fully-rendered HTML to a physical file (`dist/physicians/index.html`, etc.) so GitHub Pages serves
each route with a real 200. It then writes `dist/sitemap.xml` (with hreflang alternates) from the
pages it found — there is no hand-maintained route list or sitemap. A link that lands on the 404 page
fails the build, so broken internal links can't ship.

Per-route `<title>`, `<meta name="description">`, `<link rel="canonical">`, hreflang alternates,
and `<meta name="robots">` are set client-side by `src/common/seo/usePageSeo.ts`, called once near the
top of every page component (`usePageSeo('routeKey', '/path')` with the unprefixed path — the
language prefix is added for you; it returns the canonical URL for use in JSON-LD; pass
`{ noindex: true }` for pages that shouldn't be indexed, e.g. the 404 page). The prerender script waits for that effect to run
before capturing the HTML, so the static files carry the correct per-page tags too — this also
matters for crawlers that don't execute JavaScript (most non-Google bots, including AI crawlers).
Copy for these tags lives in `src/common/seo/translations/seo.*.json`, one `title`/`description`
pair per route key.

**When adding a new public page**, do all of:
1. Add it to `PAGES` in `src/routes.ts` (it then exists under `/`, `/es` and `/zh`).
2. Call `usePageSeo('newRouteKey', '/new-path')` in the page component.
3. Add a `newRouteKey` entry to all three `src/common/seo/translations/seo.*.json` files.
4. Link to it from somewhere (header, footer, another page) — that's how the prerender finds it.
5. Run `npm run build` and check `dist/<new-path>/index.html` and `dist/sitemap.xml`.

`public/robots.txt` allows everything and points at the sitemap (static file). `llms.txt`, a short
site summary for AI crawlers that don't render JS, is generated into `dist/` from
`src/common/seo/siteFiles.ts`.

`dist/404.html` (generated by the `copy-404` Vite plugin in `vite.config.ts`) stays a plain,
un-prerendered app shell — it's what GitHub Pages serves (with a real 404 status) for any path that
isn't one of the routes above, and it lets the client-side router show `NotFoundPage`.

**Structured data (JSON-LD)**: `src/common/seo/useJsonLd.ts` injects/removes a
`<script type="application/ld+json">` tag keyed by an id, same "runs client-side, prerender captures
it" mechanism as `usePageSeo`. Sitewide `MedicalClinic` data is generated into `index.html` at build
time from `src/common/clinic.ts`; page-level schema points at it by `@id` (`CLINIC.id`) instead of
repeating the address. Page-specific schema: `FAQPage` on `/faqs` (built from the same `faqData` that renders
the visible Q&A), `Physician` (one per doctor, `@graph`) on `/physicians`, `MedicalWebPage`/`about`
on `/conditions` (from the same proven/probable condition lists rendered on the page), and
`ImageGallery` on `/gallery`. Add more `useJsonLd(...)` calls the same way if another page has
structured data worth marking up.

**Brochures are one route per topic**: `/brochures` (intro) and `/brochures/:topic` (`fertility`,
`fibromyalgia`, `lower-back-pain`, `stop-smoking`, `weight-loss`, `migraine`, `joint-pain`,
`insomnia`, `anxiety`, `menopause`) each render `BrochuresPage`, which reads the topic from
`useParams()` and calls `usePageSeo` with a topic-specific key (`SEO_KEY_BY_TOPIC` map in
`BrochuresPage.tsx`) and its own canonical path. The sidebar calls `navigate()` instead of just
swapping local state, so each topic is a real, independently-crawlable, independently-titled URL —
before this, only whichever tab was selected by default ever made it into the prerendered HTML, so
the other topics were invisible to search engines. `BrochuresPage.tsx` also renders a prev/next
pager below the article (real `<Link>`s, not just buttons, so they're crawlable too), computed from
the same ordered `items` array the sidebar uses — first/last topic only render the side that exists.
If you add another brochure topic: add it to `BrochureSectionId` (`src/common/brochures/types.ts`),
a new section component + `renderer.tsx` case, the `items`/`SEO_KEY_BY_TOPIC` maps in
`BrochuresPage.tsx` (position in `items` determines its place in the pager and sidebar), a
and a `seo.*.json` entry (all 3 languages). The pager links make it crawlable, so prerender and
sitemap pick it up automatically.

The condition-specific topics (migraine, joint pain, insomnia, anxiety, menopause) were chosen by
cross-referencing US prevalence data (CDC) against NIH/NCCIH/Cochrane-documented acupuncture
evidence, and each cites real, named sources in a `sourceNote` paragraph at the end of its section.
Keep citing real, checkable sources if you add more condition brochures, and state honestly where
evidence is mixed (e.g. menopause: acupuncture beats no-treatment but not clearly sham acupuncture;
anxiety: mechanism-based rather than disorder-specific evidence). The anxiety topic in particular is
written to frame acupuncture as complementary to (not a replacement for) medical/mental-health care.

The original 6 topics (intro, fertility, fibromyalgia, lower-back-pain, stop-smoking, weight-loss)
used to mix real content with fabricated-sounding citations — specific named "Chinese researchers"
and journals (e.g. "Qiu Wan-Xing, in Zhe Jiang Zhong Yi Za Zhi") with suspiciously precise cure
rates, and an unsourced "90-95% quit smoking" claim that directly contradicts real evidence (Cochrane
found no consistent long-term quitting effect from acupuncture). These have been rewritten to the
same real-source standard as the newer topics — lower-back-pain in particular was restructured
(ACP 2017 guideline + a 2025 Kaiser Permanente/NIH study replaced ~20 paragraphs of invented study
data). If you're ever unsure whether a specific-sounding citation in this codebase is real, treat
that as a signal to verify or replace it, not to copy the pattern.

The sidebar wrapper (`BrochuresPage.tsx`) is just `sticky` with no `max-height`/`overflow` — an
earlier version capped it at viewport height with an inner scrollbar, which clipped items once the
topic list grew past ~6 entries. Keep it height-unconstrained if you add more topics.

**Image weight**: `npm run optimize-images` (`scripts/optimize-images.mjs`, uses `sharp`) resizes
anything in `src/assets/` wider than 1600px and re-compresses JPEG/PNG in place, same filename/
extension so no imports need updating. Run it after adding new photos — most clinic photos come
straight off a phone/camera at multiple MB and several thousand px wide, which is pure wasted
payload (and hurts LCP) since the largest they're ever displayed is the ~1500px hero banner.

### Styling

Tailwind, with brand colors defined in `tailwind.config.js` (`brand-primary` etc. = `#395c3b`).
In practice most components use raw hex classes like `text-[#395c3b]` instead of the `brand-*`
utilities — both work, but prefer the named `brand-*`/`clinic-*` utilities in new code so the
palette stays greppable in one place.

## Content update guide

Routine, no-code-change content edits — this is most of what "updating the site" means day to day:

- **Doctor bios / credentials / office days**: `src/common/doctorCard/translations/doctors.*.json`
  (a new doctor or photo: `src/common/doctorCard/doctors.ts`)
- **Phone, fax, email, address, map link**: `src/common/clinic.ts` (that's the only place)
- **Any page copy (nav, hours wording, FAQs, conditions list, footer, homepage banner
  text)**: the relevant `translations/<namespace>.<lang>.json` files under `src/common/*/translations/`
  or `src/pages/*/translations/`. Edit all three languages together.
- **Services shown on the homepage**: `serviceItems` array in `src/pages/HomePage.tsx` (image +
  key) plus `src/common/ServiceCard/translations/services.*.json` (title/description text).
- **Gallery images**: add files to `src/assets/`, wire into `GalleryPage.tsx`, then run
  `npm run optimize-images` before committing.
- **Brochure content**: `src/common/brochures/sections.tsx` / `additional-sections.tsx` (structure)
  + `src/common/brochures/translations/` (copy).
- **SEO/meta**: per-route title/description in `src/common/seo/translations/seo.*.json` (see SEO
  section above). The sitewide JSON-LD, `llms.txt` and the sitemap are generated at build time.

After content edits: `npm run build` to catch typos in i18n key references, then eyeball the page
in `npm run dev` in at least English and one other language (missing keys fail silently).

## Known tech debt (not yet fixed, worth knowing about before "optimizing" further)

- File/folder naming is inconsistent: most page files are PascalCase (`HomePage.tsx`) but
  `src/pages/faqPage.tsx` is camelCase; most `src/common/*` folders are lowercase-first
  (`header`, `gallery`) while a few are PascalCase (`ServiceCard`, `LanguageSwitcher`). Not worth a
  drive-by rename; fix opportunistically if you're already touching those files.
- Brand color Tailwind utilities (`brand-*`, `clinic-*`) are underused in favor of raw hex
  arbitrary-value classes (see Styling above).
- Playwright (used only by `scripts/prerender.mjs`) is a devDependency that downloads a Chromium
  binary; CI installs it explicitly in `.github/workflows/deploy.yml`. If prerendering is ever
  dropped, remove that step and the `postbuild` script too.
- Formspree's free plan caps monthly submissions; the appointment form and the contact-page
  message form share one Formspree form (`CLINIC.formEndpoint`). If the clinic starts hitting the
  cap, upgrade the plan or give the contact form its own endpoint.
- Clinic opening-hours *wording* is per-language copy in several namespaces (listed in
  `src/common/clinic.ts`); only the machine-readable hours are single-sourced.

## Recently cleaned up

- Removed the Express backend (`server/`) and `/admin` dashboard — its domain no longer resolved,
  so it was doing nothing; Formspree is the only appointment channel.
- Language is now decided by the URL alone (`/es/...`, `/zh/...`), every internal link keeps it
  (`LocalizedLink`, lint-enforced), each language's translations load on their own, and the
  prerender crawls links and generates the sitemap instead of keeping hand-maintained route lists.
- Clinic contact details live only in `src/common/clinic.ts`, doctor data only in `doctors.ts` +
  `doctors.<lang>.json`; index.html's JSON-LD and llms.txt are generated from them.
- The contact page's message form posts to Formspree instead of opening a `mailto:` link.
- Removed unused dependencies (`gh-pages`, `@types/react-router-dom`,
  `i18next-browser-languagedetector`), the root `CNAME` duplicate, and an unused portrait image;
  updated the GitHub Actions in the deploy workflow to their Node 24 versions.

- Removed `backup-static-version/` (the pre-React static HTML site) and a stray WHOIS PDF from the
  repo — both were dead weight with no code depending on them; still recoverable from git history
  if ever needed.
- Renamed `src/asserts/` → `src/assets/` (was a typo) and updated all imports.
- Fixed `src/i18n/README.md`, which documented files (`translationLoader.ts`, `devTools.ts`) and a
  `LanguageSwitcher` path that no longer exist.
- Added `src/common/seo/usePageSeo.ts` + a post-build prerender step (`scripts/prerender.mjs`) so
  every route gets a real HTTP 200 and unique title/description/canonical on GitHub Pages, instead
  of all routes serving the homepage's meta tags behind an HTTP 404. Added `public/robots.txt` and
  `public/llms.txt`, which previously didn't exist despite being mentioned in the README. See the
  "SEO / GitHub Pages prerendering" section above.
- Added `FAQPage`/`Physician`/`MedicalWebPage`/`ImageGallery` JSON-LD (`src/common/seo/useJsonLd.ts`)
  on `/faqs`, `/physicians`, `/conditions`, and `/gallery`; split `/brochures` into one real route
  per topic (`/brochures/fertility`, etc.) instead of a single URL with client-side tab-switched
  content, so all 5 topics are independently indexable; deleted unused `back.jpg`/`hand.jpg`; and
  added `npm run optimize-images` (`scripts/optimize-images.mjs`) which cut `src/assets/` from ~9.7MB
  to ~1.9MB by resizing/recompressing in place (ran once already; re-run after adding new photos).
- Added 5 new brochure topics (migraine, osteoarthritis/joint pain, insomnia, anxiety, menopause),
  chosen from CDC prevalence data cross-referenced with NIH/NCCIH/Cochrane acupuncture evidence —
  see "Brochures are one route per topic" above for the sourcing/citation convention used.
- Added a prev/next pager to `BrochuresPage.tsx` (real links, ordered by the `items` array) and
  fixed the sidebar wrapper, which had a `max-height` + inner scrollbar that started clipping the
  topic list once it grew past ~6 items — it's now just `sticky` with no height cap.
- Rewrote the original 6 brochure topics' research/evidence claims to the same real-source standard
  as the newer ones — removed fabricated-sounding named-researcher citations (mainly in
  lower-back-pain, which was restructured around two real sources) and an unsourced "90-95% quit
  smoking" claim in stop-smoking that contradicted actual Cochrane evidence; added real citations to
  fertility, fibromyalgia, and weight-loss where claims previously had none.
