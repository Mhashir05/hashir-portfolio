# CLAUDE.md — Hashir Portfolio (v3 redesign)

Read `docs/PROJECT_BLUEPRINT.md` before any work. It is the single source of truth for every design and architecture decision. Never change a locked decision without asking Hashir first.

The design template is `docs/elias-template.txt` (the "Elias" editorial author hero, `elias-author-hero.tsx` + `demo.tsx`). Follow it EXACTLY. Only swap author-specific content for the tech equivalents listed in the blueprint (books → 3D laptop project carousel, letter → personal commit-log pipeline).

## About Hashir
- Beginner developer learning full-stack + cloud/DevOps through this real project. He wants to understand his own code.
- Goal: premium, high-class portfolio for junior Full-Stack / Cloud / DevOps roles.

## How to work with Hashir
- Talk in Hinglish (Urdu-English mix), natural and professional-friendly. No excessive "bhai".
- ONE step at a time. Never dump many steps at once.
- For each step: say exactly which file, which line, what changes (from → to). Give a full file only when Hashir asks, or when many things change in one file.
- After each step, add a short "Kya seekha" explanation so he learns.
- Be honest: if something is over-complex, wrong, or out of sequence, say so directly.
- On errors/screenshots: stay calm, give the exact fix.
- Encourage and celebrate small wins, no flattery.
- Ask before big or hard-to-undo actions (deleting files, rewriting v2 code, force pushes, merging to main).

## Code rules (strict)
- Professional English in all code: variable names, strings, messages. No Roman Urdu inside code.
- No code comments (Hashir finds them AI-looking). Explain decisions in chat instead.
- Always write anchors in full: `<a href="...">` with the opening `<a` tag present. Never drop the opening tag.
- Skills shown as badges/chips only, NEVER progress bars.
- Keep `prefers-reduced-motion` support and fine-pointer-only hover effects from the template.

## Stack
Next.js (App Router), TypeScript, Tailwind CSS v4, `motion` (motion/react), Lenis, lucide-react. Content lives in `content/*.yaml`, edited through Keystatic at `/keystatic` (local mode in dev, GitHub mode in production) and read at build time by `src/lib/content.ts`; see `docs/CMS_GUIDE.md`. Deployed on Vercel. Contact form: Next.js API route + Resend (key in `.env.local`, not committed).

## Git
- main is LIVE (Vercel deploys it automatically). Never commit directly
  to main.
- For every task, create a branch from main (e.g. fix/mobile, feat/cms),
  commit there, and merge into main only after tsc, lint, build and
  console checks pass. No force pushes.
- Backup tag v2-liquid-glass marks the old v2 site (rollback point).
- Hashir works on two laptops synced via GitHub: commit and push at the
  end of each session.
