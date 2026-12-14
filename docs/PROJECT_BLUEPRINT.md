# Muhammad Hashir — Portfolio · Project Blueprint

> Single source of truth for this project. Keep THIS file in Project knowledge so every chat can reference it.
> Last updated: 2026-12-15 (v3 — FULL REDESIGN on the "Elias" editorial template; liquid-glass v2 is SUPERSEDED)

---

## 1. Overview
- **Owner:** Muhammad Hashir — Cloud Native Full-Stack Developer, Karachi, Pakistan
- **Goal:** Premium portfolio that looks like a real developer + UI/UX designer built it. Fully mobile responsive.
- **Stack:** Next.js (App Router) + TypeScript + Tailwind CSS v4 + `motion` (motion/react, the new name of Framer Motion) + Lenis + lucide-react
- **Current phase:** REDESIGN (v3) — Hero + architecture locked; waiting on assets/text from Hashir.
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
├─ Hero              (template exact)
├─ About
├─ Skills
├─ Projects
├─ Services
├─ CV                (CV preview on the page + Download link)
└─ Contact           (target of the navbar CONTACT button)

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
| Hardcover books carousel (3D, tilts to cursor, cover opens on click, slides to next) | **3D laptop carousel** — same mechanism: lid = cover hinge; hover lifts lid slightly, click opens it fully; screen shows project screenshot + tech stack; next project slides in |
| "Letter to tomorrow" (typewriter → stamp → envelope → wax seal → postmark) | **Personal commit log** — label "Commit log"; personal commits typed as `git commit -m "…"` → **SHIP IT** stamp → pipeline Build ✓ → Test ✓ → Deploy ✓ → **LIVE · <date>** badge → next commit; counter "Commit 01 / 04" |
| Author cut-out portrait | Hashir's cut-out photo — transparent background, cropped at the waist, portrait ratio ≈ 1072×1336 (to be supplied) |

- Commit messages are individual growth goals; final wording to be chosen by Hashir (samples only so far: "Automate everything I do twice", "Learn Kubernetes beyond the tutorials", "Ship one real project every month", "Write code I'm proud to read later").
- Rejected: real/fake books (misleading for a developer); terminal-only card and Docker-container card (laptop chosen); team-framed letter ("Dear future team") — individual only; option of HASHIR on line 1 (reads as "Hashir Muhammad").

## 6. Section rules
- The template covers ONLY the Hero. All other sections must be designed in the same v3 design language.
- Skills = badges/chips only, NEVER progress bars
- Services section is KEPT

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
- [ ] Hero text: 3 roles, 3-line headline, 1–2 line description, 4 personal commit messages

## 11. Carried over from v2 (still valid)
- Contact form backend: Next.js API route + Resend (key in `.env.local` + Vercel env vars)
- Certificate PDFs + resume PDF in `public/certificates/`
- Code style: no code comments; `<a href="...">` opening tag always written in full
- Multi-machine workflow (office + home laptops) synced via GitHub
- Future phase (optional): Firebase integration + admin panel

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
- [x] 2026-12-15: Elias template added to `src/components/ui/elias-author-hero.tsx` and rendered on the home page; v2 navbar removed from the layout
- [x] 2026-12-15: Phase 1: Inter 900 / Figtree / IBM Plex Mono loaded, global `ea` tokens in `globals.css`, "Open to work" status note, MUHAMMAD / HASHIR name sizing
- [x] 2026-12-15: Phase 2: book carousel replaced by the 3D laptop project carousel (auto-cycle, cursor tilt, lid peek, click to open, Escape to close)
- [x] 2026-12-15: Phase 3: letter replaced by the personal commit-log pipeline (typed commit → SHIP IT → build/test/deploy → LIVE)
- [x] 2026-12-15: Phase 4: content files in `src/content`, sections About · Skills (chips) · Projects (filters) · Services · CV · Contact (Resend form) · footer, and the `/certificates` page
- [x] 2026-12-15: Phase 5 QA: tsc, lint (0 errors) and build pass; 0 console errors on `/` and `/certificates` (normal and reduced motion); 375/768/1024/1440 checked; keyboard focus checked; scroll locked under the splash; contact route no longer crashes the build without `RESEND_API_KEY`
- [ ] NEXT: Hashir provides portrait, project screenshots (`public/projects/<slug>.webp`), hero text and commit messages → final template comment cleanup → review → merge to `main` → deploy
