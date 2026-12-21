# Muhammad Hashir — Portfolio · Project Blueprint

> Single source of truth for this project. Keep THIS file in Project knowledge so every chat can reference it.
> Last updated: 2026-12-15 night (v3 — FULL REDESIGN on the "Elias" editorial template; liquid-glass v2 is SUPERSEDED)

---

## 1. Overview
- **Owner:** Muhammad Hashir — Cloud Native Full-Stack Developer, Karachi, Pakistan
- **Goal:** Premium portfolio that looks like a real developer + UI/UX designer built it. Fully mobile responsive.
- **Stack:** Next.js (App Router) + TypeScript + Tailwind CSS v4 + `motion` (motion/react, the new name of Framer Motion) + Lenis + lucide-react
- **Current phase:** v3 LIVE — `redesign-v3` merged into `main` on 2026-12-17 (v2 backed up as tag `v2-liquid-glass`); portrait, screenshots and final copy approval from Hashir pending.
- **Voice rule:** Represent Hashir as an INDIVIDUAL everywhere. First person ("I build…"). No "team" / "we" framing.

## 2. Links / Contact (from CV)
- Email: hashirn77@gmail.com
- Phone: +92 320 928 8500
- GitHub: github.com/Mhashir05
- LinkedIn: linkedin.com/in/muhammad-hashir-9b7a162a5
- Location: Karachi, Pakistan
- Repo: github.com/Mhashir05/hashir-portfolio · Live (v2): hashir-portfolio-pink.vercel.app

## 3. System architecture (LOCKED 2026-12-15)
- **Structure:** exactly as the template, extended with Hashir's sections
- **Data:** static (TypeScript content files, e.g. `content/projects.ts`, `content/skills.ts`) — no database
- **Deployment:** Vercel (push to GitHub → auto deploy)

```
/                    Main page (single page, scroll)
├─ Hero              (template exact; top-right "Selected work" button → #projects)
├─ 01 About
├─ 02 Skills
├─ 03 Projects       (full-bleed 3D laptop showcase, #projects)
├─ 04 Services
├─ 05 CV             (CV preview on the page + Download link)
├─ 06 Contact        (target of the navbar CONTACT button)
└─ Footer

Page order follows the navbar (Hashir's decision, 2026-12-17).

/certificates        Separate page displaying all certificates
```

**Navbar (template's mirrored 2 | logo | 2 layout kept)**
```
About · Skills  |  HASHIR  |  Projects · Services     [CONTACT]
```
- Template's Books / Journal links replaced by Skills, Services, Projects
- "Home" link dropped — the HASHIR wordmark links to the top
- Wordmark = **HASHIR** (not MUHAMMAD)
- Navbar status: **"Open to work"** only (NOT "Junior DevOps"); the template's dot + detail text are removed
- CV and Certificates are reached from inside the page, not from the navbar
- **Social links:** LinkedIn and GitHub only

## 4. Design System v3 (LOCKED — follow the Elias template EXACTLY)
**Source:** "Elias" editorial author hero component (`elias-author-hero.tsx`, shadcn-style, placed in `/components/ui`). Hashir's instruction: follow the template exactly; only swap author-specific content for tech equivalents.

**Colors (template tokens)**
| Token | Value | Use |
|---|---|---|
| `--color-ea-page` | `#f6f4f0` | page background (cream) |
| `--color-ea-accent` | `#ff4829` | accent orange |
| `--color-ea-ink` | `#171412` | primary text / ink |
| `--color-ea-muted` | `#77716e` | secondary text |
| `--color-ea-paper` | `#efe9df` | paper/card surfaces |

**Typography**
- Display: **Inter 900** (giant name, titles)
- Body: **Figtree 300–600**
- Mono: **IBM Plex Mono 400**

**Signature motion & effects (keep all)**
- Ink splash intro: name traced in outline → light floods letters → page opens through a growing hole (any key / click skips)
- Name letters rise from masks (line 1 from below, line 2 from above, right-to-left)
- Ink-spotlight cursor on desktop (outlined name + duotone portrait inside the spotlight)
- Custom ink cursor (dot / link ring / "Click" disc over the interactive card)
- Parallax depth on name and portrait
- Ink-flood pill buttons with arrow-swap; rolling nav labels; breathing status dot
- Shared ease `cubic-bezier(0.16, 1, 0.3, 1)`; full `prefers-reduced-motion` support; hover effects only on fine pointers

## 5. Hero — locked decisions (v3)
| Template element | Hashir's version |
|---|---|
| Name: ELIAS (orange, line 1) / MONROE (ink, line 2) | **MUHAMMAD** (orange, line 1) / **HASHIR** (ink, line 2) — exact template layout; only font sizes re-tuned so the longer words fit |
| Hardcover books carousel (3D, tilts to cursor, cover opens on click, slides to next) | **"Selected work" ink button** in the hero's top-right slot, scrolling to `#projects`. The 3D laptop moved out of the hero into a full-bleed `#projects` showcase (Hashir's decision, 2026-12-16; placed after Skills since 2026-12-17): same mechanism (tilt to cursor, hover lifts the lid, click/tap opens it to the screenshot, Escape closes, auto-cycle) plus filter tabs, prev/next, dots and arrow keys |
| "Letter to tomorrow" (typewriter → stamp → envelope → wax seal → postmark) | **Personal commit log** — label "Commit log"; personal commits typed as `git commit -m "…"` → **SHIP IT** stamp → pipeline Build ✓ → Test ✓ → Deploy ✓ → **LIVE · <date>** badge → next commit; counter "Commit 01 / 04" |
| Author cut-out portrait | Hashir's cut-out photo — transparent background, cropped at the waist, portrait ratio ≈ 1072×1336 (to be supplied) |

- Commit messages are individual growth goals; final wording to be chosen by Hashir (samples only so far: "Automate everything I do twice", "Learn Kubernetes beyond the tutorials", "Ship one real project every month", "Write code I'm proud to read later").
- Rejected: real/fake books (misleading for a developer); terminal-only card and Docker-container card (laptop chosen); team-framed letter ("Dear future team") — individual only; option of HASHIR on line 1 (reads as "Hashir Muhammad").

## 6. Section rules
- The template covers ONLY the Hero. All other sections must be designed in the same v3 design language.
- Skills = badges/chips only, NEVER progress bars
- Services section is KEPT — 4 services (carried from v2): Full-Stack Web Development · Cloud & DevOps Deployment · Software QA & Testing · AI Integration & Automation

## 7. Content — Projects
- **Lux Resin — E-Commerce Catalogue Platform** *(featured)* — Next.js 14, TypeScript, Tailwind, PostgreSQL, Prisma, Next-Auth, Docker, AWS EC2, NGINX, GitHub Actions. Live: lux-resin-impression.vercel.app *(under development)*. Category: Web / Cloud.
- **NIT-MMF Landing Page — National Investment Trust** — Next.js, Tailwind, Vercel. Conversion-focused single-page marketing site. Category: Web.
- **EventBridge AI — Final Year Project** — Laravel, PHP, Python, Django, MySQL, Qdrant, LangChain. AI event discovery/recommendation for Karachi communities. Live: eventbridgeai.com. Category: AI.
- **AI Vehicle Classification System** — Python, Machine Learning, image processing. Category: AI.
- (Open question: add PixelKit / RAG assistant to the laptop carousel?)

## 8. Content — Experience & Education
**Experience**
- Bank Alfalah — Technology Audit Intern (Aug-Oct 2025), Karachi. IT systems/controls review, access reviews, audit reports, cybersecurity risk & IT governance exposure.
- Code Alpha — Web Development Intern (Aug-Nov 2024), Remote. Age Calculator web app; component structuring, cross-browser testing, responsive UI.

**Education**
- SSUET — BS Software Engineering (2022-2026)
- Govt Degree College, SRE Majeed — Pre-Engineering, Grade A (2020-2022)

**Certifications:** Cloud Computing (NED UET — PITP) · Web Development (Saylani — SMIT) · Office Automation (Aptech) — displayed on the separate `/certificates` page
- `/certificates` currently shows 3 PDFs (Bank Alfalah internship, Code Alpha internship, NED cloud cert). Saylani + Aptech PDFs are MISSING from `public/certificates/`.
- Resume lives at `public/resume.pdf` (not in `public/certificates/`).

## 9. Content — Skills (grouped)
- **Frontend:** React, Next.js, TypeScript, HTML5, CSS3, JavaScript, Tailwind CSS, Bootstrap, Responsive Design
- **Backend / DB:** Node.js, Prisma, PostgreSQL, MySQL, Firebase, MongoDB, SQL Server, REST APIs
- **Cloud / DevOps:** Docker, Kubernetes (basics), OpenStack, AWS (EC2), NGINX, CI/CD (GitHub Actions), Linux, VM Deployment
- **Testing / SQA:** Manual Testing, Selenium, JIRA, Test Case Writing, Unit Testing, Bug Reporting
- **AI / Python:** Python, LangChain, Qdrant (Vector DB), Embeddings, Django (basic)
- **Cybersecurity:** Ethical Hacking (fundamentals), IT Governance, IT Risk Assessment, E-Audit, Audit Documentation
- **Languages:** JavaScript, TypeScript, Python, Java, PHP, HTML, CSS
- **Tools:** Git, GitHub, VS Code, MS Office

## 10. Pending from Hashir
- [ ] Cut-out portrait photo (≈1072×1336, waist crop; a normal photo is fine, background can be removed)
- [ ] Project screenshots, 16:10 (e.g. 1440×900), one per carousel project + final project list
- [ ] Hero text: 3-line headline + 1–2 line description → Keystatic **Hero** (`content/hero.yaml`) (draft written 2026-12-17: "I build web apps / and ship them / to the cloud." + "Software Engineering graduate from Karachi, working across full-stack development and cloud/DevOps." — awaiting Hashir's approval)
- [ ] 4 personal commit messages → Keystatic **Hero** → Commit log messages
- [ ] Project screenshots: upload in Keystatic **Projects** → Screenshot (saved as `public/projects/<slug>/screenshot.<ext>`)
- [ ] Saylani + Aptech certificate PDFs
- [ ] Create `.env.local` (RESEND key) on this laptop and test the contact form once

## 11. Carried over from v2 (still valid)
- Contact form backend: Next.js API route + Resend (key in `.env.local` + Vercel env vars)
- Certificate PDFs and previews in `public/certificates/<slug>/` (old `/certificates/<slug>.pdf` URLs redirect); resume at `public/resume.pdf`
- `/api/contact` now reads the Resend key per request (build no longer fails without `.env.local`)
- Code style: no code comments; `<a href="...">` opening tag always written in full
- Multi-machine workflow (office + home laptops) synced via GitHub
- CMS: Keystatic (Git-based) replaced the Firebase idea (Hashir's decision, 2026-12-21); see `docs/CMS_GUIDE.md`

## 12. Working across chats (how to)
- Keep THIS blueprint in **Project knowledge** (claude.ai chats) AND in the repo at `docs/PROJECT_BLUEPRINT.md` (Claude Code). Keep both copies in sync.
- Template file lives in the repo at `docs/elias-template.txt`; Claude Code rules live in `CLAUDE.md` at the repo root.
- When starting a new chat, paste this primer:
  > "Continue Hashir portfolio project. Refer PROJECT_BLUEPRINT.md (v3) in project knowledge. We're at: <current step>."

## 13. Progress log
- [x] v2 liquid-glass site built and deployed (superseded)
- [x] 2026-12-01: Full redesign chosen
- [x] 2026-12-14: Elias template received and reviewed; follow exactly
- [x] 2026-12-14: Hero mapping locked: MUHAMMAD/HASHIR name · 3D laptop project carousel · personal commit-log pipeline · individual voice
- [x] 2026-12-15: Architecture locked: single page + /certificates, static data, Vercel, nav About·Skills | HASHIR | Projects·Services + CONTACT, status "Open to work", LinkedIn + GitHub only
- [x] 2026-12-15: Repo cloned on current laptop, branch `redesign-v3` created, `npm install` + `motion` installed, v2 runs locally
- [x] 2026-12-15: `CLAUDE.md` + `docs/` added for Claude Code
- [x] 70eef9e — Elias template on home page (`src/components/ui/elias-author-hero.tsx`), v2 Navbar removed from layout
- [x] 5028f5b — Phase 1: fonts via next/font, ea tokens in globals.css, "Open to work" status, MUHAMMAD/HASHIR sizing
- [x] 9f902d7 — Phase 2: 3D laptop project carousel replaces books
- [x] 51b24a1 — Phase 3: commit log (SHIP IT → Build/Test/Deploy → LIVE) replaces letter
- [x] af4f2d0 — Phase 4: `src/content/*` files, About / Skills (chips) / Projects (filters) / Services / CV / Contact (Resend) / footer, `/certificates` page
- [x] ad15991 — Phase 5: QA (tsc, lint, build pass; 0 console errors; hydration, Lenis-during-splash and Resend build-crash bugs fixed)
- [x] 2026-12-16: Branch pushed; Hashir's visual review done; name balance (larger HASHIR) APPROVED; custom cursor dot/spotlight confirmed as intended
- [x] 2026-12-16: Unused v2 files removed (src/components/About, Contact, Experience, Hero, Marquee, Navbar, Projects, Reveal, SectionGlow, Services, Skills; public SVGs) and framer-motion uninstalled; name balance kept as is until Hashir's visual review
- [x] 4ec34e1 — Hero roles stay on one line on desktop; on phones a wrap can never leave a "/" at a line end
- [x] 08f500e — Laptop moved from the hero to a full-bleed `#projects` showcase right after the hero (Hashir's decision, 2026-12-16): real 3D laptop (lid + screen, keyboard base), ~70vw desktop / full width mobile, filters, prev/next, dots, arrow keys; hero top-right slot is now a "Selected work" button; old projects grid removed
- [x] 2026-12-16: QA: tsc, lint (0 errors), build pass; 0 console errors on `/` and `/certificates` (normal + reduced motion); 375/768/1024/1440 checked; keyboard order checked
- [x] 2026-12-17: Page order now follows the navbar (Hashir's decision): Hero → About 01 → Skills 02 → Projects 03 → Services 04 → CV 05 → Contact 06 → footer; "Selected work" still scrolls to #projects
- [x] 2026-12-17: Security audit: no secrets in any branch or commit; `.env*` ignored; npm audit 0 (next 16.5.3, react 19.3.1); contact API hardened (same-origin, strict schema + limits, escaping, honeypot, per-IP rate limit, generic errors); security headers + CSP in next.config (`'unsafe-inline'` kept for Next's inline scripts on static pages and the template's inline styles); PDFs allow framing by the site itself only
- [x] 2026-12-17: Hero placeholder copy replaced with a first-person draft (pending Hashir's approval)
- [x] 2026-12-17: GO LIVE — tag `v2-liquid-glass` on old main pushed; `redesign-v3` merged into `main` (no force push), build passed on main, main pushed
- [x] 2026-12-18: Mobile audit + fixes on branch `fix/mobile` (10 emulated devices 320–1024px, touch + DPR + mobile UA; screenshots kept locally in `docs/qa/mobile/`, git-ignored): PDF iframes replaced by preview cards with Open/Download on touch and small screens; empty portrait sheet hidden until a portrait exists; "Selected work" placed right after the intro on phones; 44px tap targets on coarse pointers; WCAG AA contrast (muted `#6e6865`, new `--color-ea-accent-text` `#c8361c` for small orange text); laptop swipe left/right + touch hint; no text under 12px on phones; section titles fit at 320px; anchor links re-check their target; `content-visibility` on sections below the hero. Desktop 1440 layout unchanged. Merged into `main`
- [ ] Decisions for Hashir to confirm: darker orange `#c8361c` for small orange text only (big name and buttons keep `#ff4829`); faded "SHIP IT" stamp kept as designed (decorative, below AA until it lights up); CV on phones shows the preview card instead of the PDF
- [x] 2026-12-18: Performance phase on branch `perf/mobile`: template CSS moved from a JS string into `elias-author-hero.css`; section scroll reveals (`Written`, `RiseWords`, `DrawnRule`) are now server-rendered with CSS transitions and one shared `RevealObserver` (same values, easing and delays); `/certificates` shows WebP thumbnails via `next/image` instead of PDF iframes (real PDF only on Open/Download); `content-visibility` removed from sections because IntersectionObserver missed reveals inside it. Tried and reverted (no measurable gain or a visual risk): Lenis loaded on idle, near-viewport hydration of the showcase and contact form, no preload for Figtree/Plex Mono. Lighthouse mobile, median of 5 (main → branch): `/` perf 74 → 72, TBT 1602 → 1982 ms, LCP 0.94 → 1.12 s (within this machine's noise); `/certificates` perf 72 → 78, LCP 3.50 → 0.94 s; desktop `/certificates` perf 94 → 100. Merged into `main`
- [x] 2026-12-21: Reveal fallback on branch `fix/reveal-fallback` (content must never stay hidden): progressive enhancement, so reveal targets are visible by default and only hidden under `html.ea-reveal-ready`, set by a tiny inline script in `<head>` before first paint (no JS = everything visible; if the app JS never starts, the class is removed 5 s after load). `RevealObserver` keeps the IntersectionObserver and adds a sweep that reveals every pending element in or above the viewport on scroll end (`scrollend` + debounced `scroll`), resize, hash and nav-link jumps, back/forward (`popstate`, `pageshow`), plus a 1.5 s safety check that shows any element in or above the viewport instantly if it is still hidden. Same values, easing and delays; reduced motion still instant. Desktop and mobile look identical to `main`. Merged into `main`
- [ ] Hero animation rewrite (splash mask, letter-by-letter name, motion springs into CSS) POSTPONED (Hashir, 2026-12-18): first measure the live site on PageSpeed Insights. Remaining cost on `/` is the hero's first layout during HTML parse, the hydration of the motion-heavy hero and the intro animations
- [x] 2026-12-21: CMS with Keystatic on branch `feat/cms` (Hashir's decision): all content moved from `src/content/*.ts` into `content/*.yaml` (singletons profile, hero, about, skills, cv; collections projects, services, experience, education, certificates) with required fields, length limits and URL validation; read at build time by a server-only reader (`src/lib/content.ts`), so `/` and `/certificates` stay static and the public JS is unchanged (no Keystatic code in public chunks). Admin at `/keystatic` (own root layout; public routes in the `(site)` group): local mode in dev, GitHub mode in production committing to `main`; shows a "not configured" page when env vars are missing. noindex (meta, X-Robots-Tag, robots.txt). Wider CSP only on `/keystatic` and `/api/keystatic` (api.github.com, raw/avatars.githubusercontent.com, Google Fonts for the admin UI, form-action github.com). Render identical to `main` at 375/1440. Merged into `main`
- [x] 2026-12-21: Keystatic GitHub mode live: GitHub App created by Hashir and installed only on `Mhashir05/hashir-portfolio`; production callback URL confirmed; the 4 env vars (names in `docs/CMS_GUIDE.md`) added to Vercel Production via the CLI without printing values; production redeployed; Hashir logged in at `/keystatic` and the dashboard opened. Local dev back in local mode. Setup notes: the one-time setup needs `npx next dev -H 127.0.0.1` (Next 16 dev only serves its own hostname, and Keystatic moves `localhost` to `127.0.0.1`); Keystatic sets `body { overflow: hidden }` globally, so `/keystatic` now allows body scrolling for long pages like setup (the dashboard keeps its own scroll panes). Note: branch protection that requires PRs on `main` would block Keystatic commits
- [ ] Hashir: confirm `RESEND_API_KEY` in Vercel env vars, test the live contact form once, check the Vercel deploy
- [ ] NEXT: Hashir's assets (portrait, screenshots, final hero text, commit messages) → final template-comment cleanup
