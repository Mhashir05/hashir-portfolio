# Muhammad Hashir — Portfolio · Project Blueprint

> Single source of truth for this project. Keep THIS file in Project knowledge so every chat can reference it.
> Last updated: 2026-12-22 (content from the December 2026 CV; v3 on the "Elias" editorial template; liquid-glass v2 is SUPERSEDED)

---

## 1. Overview
- **Owner:** Muhammad Hashir — Full-Stack Developer | Cloud & DevOps, Karachi, Pakistan
- **Goal:** Premium portfolio that looks like a real developer + UI/UX designer built it. Fully mobile responsive.
- **Stack:** Next.js (App Router) + TypeScript + Tailwind CSS v4 + `motion` (motion/react, the new name of Framer Motion) + Lenis + lucide-react
- **Current phase:** v3 LIVE — `redesign-v3` merged into `main` on 2026-12-17 (v2 backed up as tag `v2-liquid-glass`); portrait, screenshots and final copy approval from Hashir pending.
- **Voice rule:** Represent Hashir as an INDIVIDUAL everywhere. First person ("I build…"). No "team" / "we" framing.

## 2. Links / Contact (from CV)
- Email: hashirn77@gmail.com
- Phone: +92 320 9288500 (shown in the contact section with a tel: link, Hashir's decision 2026-12-22)
- GitHub: github.com/Mhashir05
- LinkedIn: linkedin.com/in/muhammad-hashir-9b7a162a5
- Location: Karachi, Pakistan
- Repo: github.com/Mhashir05/hashir-portfolio · Live: hashir-portfolio-pink.vercel.app

## 3. System architecture (LOCKED 2026-12-15)
- **Structure:** exactly as the template, extended with Hashir's sections
- **Data:** static YAML in `content/`, edited with Keystatic (`/keystatic`) and read at build time — no database (see `docs/CMS_GUIDE.md`)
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
Source: December 2026 CV (CV order, stacks and bullets). Link rule: live URL renders the real app → Live + GitHub (if public); live URL fails → GitHub only; neither → no buttons. Links checked in a browser on 2026-12-22.
1. **Doc Q&A Assistant** — RAG-based document assistant (2026). Python, Google Gemini API, ChromaDB, Streamlit, SQLite, pypdf, GitHub Actions. Category: AI. Private repository (note instead of buttons).
2. **Lux Resin** — E-commerce platform (2026). Next.js, TypeScript, PostgreSQL, Prisma, NextAuth, Docker, AWS EC2, NGINX, GitHub Actions. Category: Web + Cloud/DevOps. GitHub only: lux-resin-impression.vercel.app returned a server error (500) on 2026-12-22.
3. **Task Flow** — Collaborative task board (2026). React, Redux, Firebase Auth, Firestore, GSAP. Category: Web. Live + GitHub + screenshot.
4. **PixelKit** — Browser-based image toolkit (2026). HTML, CSS, JavaScript, Cloudflare Workers AI (FLUX). Category: Web + AI. Live + GitHub + screenshot.
5. **EventBridge AI** — Final year project, team of 3 (2025 – 2026). Laravel, Django, MySQL, Qdrant, LangChain, OpenAI embeddings, NGINX. Category: AI. Hashir's role: SQA, research and documentation (143-case manual test suite, 22 modules, technical report). No links: eventbridgeai.com shows a "Coming Soon" page (503) and there is no repo in Hashir's account.
- Removed 2026-12-22: NIT-MMF Landing Page, AI Vehicle Classification.

## 8. Content — Experience & Education
**Experience** (newest first, CV bullets)
- Symmetry Group Limited — Web Development Intern (Sep 2026 – Present), Karachi, Pakistan. Task Flow and PixelKit with senior code reviews; RAG document Q&A assistant as a technical assessment; PHP for a product-listing module.
- Creactive Junction — Front-end Development Intern (Aug – Sep 2026), Hybrid. Responsive front-end and web templates for KPT, NICL and NIT Money Market Fund.
- Bank Alfalah — Technology Audit Intern (Aug – Oct 2025), Karachi. IT systems and internal controls review; user access reviews and audit reports.
- Code Alpha experience removed 2026-12-22 (its certificate stays on `/certificates`).

**Education**
- SSUET — BS Software Engineering (2022 – 2026), Karachi
- Govt Degree College, SRE Majeed — Intermediate (Pre-Engineering), Grade A (2020 – 2022), Karachi

**Training** (Keystatic CV → Training, shown under Education): Cloud Computing — NED UET (PITP): Docker and Kubernetes fundamentals (KodeKloud labs), OpenStack and LocalStack via DevStack on Linux VMs · Web Development — Saylani Mass IT Training (SMIT) · Office Automation — Aptech

**Languages** (About section): Urdu (Native) · English (Fluent) · German (A1)

**Certificates page:** 3 PDFs (NED cloud, Bank Alfalah internship, Code Alpha internship). Saylani + Aptech PDFs are still MISSING.
- Resume: `public/resume.pdf` = the December 2026 CV, downloaded as `Muhammad_Hashir_CV.pdf`.

## 9. Content — Skills (grouped, exactly as the CV)
- **Languages:** JavaScript, TypeScript, Python, PHP, SQL
- **Frontend:** React.js, Redux, Next.js, HTML5, CSS3, Tailwind CSS, GSAP, responsive design
- **Backend & data:** Node.js, Express, REST APIs, Streamlit, Prisma, PostgreSQL, MySQL, SQLite, Firebase, PHP (basics)
- **AI / LLM:** Google Gemini API, ChromaDB, Qdrant (team project), embeddings, vector search, Cloudflare Workers AI, Claude Code
- **Cloud & DevOps:** Docker, Linux, AWS EC2, NGINX, GitHub Actions (CI/CD), Vercel, Cloudflare Workers, Kubernetes (basics), OpenStack / DevStack (lab), Prometheus, Grafana
- **Quality & security:** Unit testing, manual testing, test case design, bug reporting, IT audit, IT risk assessment
- **Tools:** Git, GitHub, VS Code, Resend APIs, Cloudflare, Neon, Supabase, Firebase, Meta APIs
- The CV's "Core concepts" section is intentionally NOT shown.

## 10. Pending from Hashir
- [ ] Cut-out portrait photo (≈1072×1336, waist crop; a normal photo is fine, background can be removed)
- [ ] Project screenshots for Doc Q&A Assistant, Lux Resin and EventBridge AI (Task Flow and PixelKit captured 2026-12-22)
- [ ] Hero text: 3-line headline + 1–2 line description → Keystatic **Hero** (`content/hero.yaml`) (headline "I build web apps / and ship them / to the cloud."; description updated from the CV on 2026-12-22)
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
- [x] 2026-12-22: Content updated from the December 2026 CV on branch `content/cv-update`: profile title "Full-Stack Developer | Cloud & DevOps" (also the browser title) and phone in the contact section; first-person hero description and About text from the CV, plus a Languages line; experience Symmetry Group, Creactive Junction, Bank Alfalah (Code Alpha removed); education + Training list; 5 projects in CV order with year, role, highlights and a private-repository note (NIT-MMF and Vehicle Classification removed); Task Flow and PixelKit screenshots; skills = the CV's 7 groups; new resume at `/resume.pdf` (downloads as `Muhammad_Hashir_CV.pdf`). New Keystatic fields: profile title/phone, About languages, project year/role/highlights/privateRepo, CV download name/training. Services unchanged. Merged into `main`
- [x] 2026-12-22: Follow-ups (Hashir): Services tags aligned with the CV (Selenium, JIRA and LangChain removed; Qdrant → "Qdrant (team project)"); hero description shortened to "Software Engineering graduate working across full-stack, cloud and AI-assisted engineering." (3 lines at 375/768/1440, 4 at 1024, no collisions); "Open to work" and the Contact line kept. Merged into `main`
- [x] 2026-12-22: Resume PDF corrected (no .docx source exists, so the 17 Dec PDF was edited in place with its own embedded fonts; layout, fonts and 2 pages unchanged): Lux Resin link now `github.com/Mhashir05/lux-resin-impression`, Creactive bullet now "NIT Money Market Fund". `public/resume.pdf` replaced (download name `Muhammad_Hashir_CV.pdf`). Merged into `main`
- [ ] Hashir: confirm `RESEND_API_KEY` in Vercel env vars, test the live contact form once, check the Vercel deploy
- [ ] NEXT: Hashir's assets (portrait, screenshots, final hero text, commit messages) → final template-comment cleanup
