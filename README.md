# Ishaan Jindal — Portfolio

Personal portfolio website built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

Live at → [ishaanjindal.tech](https://ishaanjindal.tech)

---

## Try it in your terminal

```bash
curl https://ishaanjindal.tech
```

The site detects terminal clients (`curl`, `wget`, `httpie`) and returns ANSI-colored ASCII output instead of HTML.

```bash
curl https://ishaanjindal.tech              # home — banner + bio + links
curl https://ishaanjindal.tech/about        # about — skills, philosophy
curl https://ishaanjindal.tech/projects     # projects — full project list
curl https://ishaanjindal.tech/contact      # contact — reach out
curl https://ishaanjindal.tech/anything     # unknown paths redirect to home
```

Browsers hitting `/about`, `/projects`, or `/contact` are redirected to the corresponding section on the SPA. Any other unknown path (browser or terminal) redirects to `/`.

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animations | Framer Motion (scroll reveals, header menu, project modal, terminal) |
| Fonts | Inter Tight (display) + Geist Mono (labels) |
| Icons | Cat mark — `favicon.ico` (16/32/48), `icon-192/512.png`, `apple-touch-icon.png`, sourced from `public/mascot.jpg` |

## Features

- **Hero** — numbered `01/06` index label, oversized uppercase name with single red accent, red poster statement column, rotating field note, CLI-mirrored status strip
- **Marquee / stats bands** — BUILD / DEPLOY / AUTOMATE / REPEAT loop and honest counts derived from `data/*.json`
- **Projects** — numbered index rows (number, title, tags, category, arrow) with detail modal and a sticky hover/focus preview panel
- **Terminal** — interactive window playing the real CLI output (`whoami`, `projects`, `contact`, `tea`, `cat`, `help`, `clear`), command buttons + typed input, static under reduced motion
- **Mascot interlude** — `public/mascot.jpg` duotoned to the house red, full-bleed poster band
- **Side quests** — the hidden layers surfaced: `/tea`, `/matrix`, Konami code, `curl` mode
- **Skills / Contact** — ruled definition-list band (`05/06`, `06/06`) with direct links, no forms
- **Resume** — downloadable PDF served from `/resume`
- **CLI Mode** — full terminal portfolio via `curl` with ANSI colors, figlet banner, and per-page navigation
- **Smart Routing** — middleware-based UA detection and browser redirects for clean URLs
- **Security** — CSP with per-request nonces and security headers

## Getting Started

```bash
npm install
npm run dev        # starts dev server on http://localhost:3000
```

Other commands:

```bash
npm run build      # production build (Turbopack)
npm run start      # serve the production build
npm run lint       # run ESLint
npm run typecheck  # TypeScript type check
```

## Environment Variables

The site builds and runs without any env vars. Project content lives in
`data/projects.json` — edit it by hand and `git commit`.

## Project Structure

```
app/
├── api/
│   ├── cli/                 # Terminal (curl) API routes
│   │   ├── render.ts        # ANSI color helpers, figlet banner, layout utils
│   │   ├── route.ts         # GET / — home banner
│   │   ├── about/route.ts   # GET /about — skills & philosophy
│   │   ├── projects/route.ts # GET /projects — project details
│   │   └── contact/route.ts # GET /contact — contact info
├── components/
│   ├── layout/              # Header (numbered nav, mobile menu), Footer
│   ├── sections/            # HeroSection, ProjectsSection, TerminalSection,
│   │                        # QuestsSection, SkillsSection, ContactSection,
│   │                        # MarqueeBand, StatsBand, MascotBand, NoteBlock
│   └── utils/               # ProjectIndexRow, ProjectPreviewModal, CopyButton, motion
├── lib/
│   ├── is-cli.ts            # Shared terminal-UA detection
│   ├── projects.ts          # Project data & types
│   ├── skills.ts            # Skill-group data & types
│   └── notes.ts             # Local first-person field notes (data/notes.json)
├── globals.css              # Design tokens, component styles, responsive rules
├── layout.tsx               # Root layout & metadata
└── page.tsx                 # Home page
data/
├── projects.json            # Projects (title, category, stack, links) — edited by hand
├── skills.json              # Skill groups shared by the web skills section and CLI /about
└── notes.json               # First-person field notes rotated in the hero
proxy.ts                     # UA detection, CLI rewrites, browser redirects, CSP nonces
public/
├── mascot.jpg               # Cat illustration — source artwork for the icons and og.jpg
├── favicon.ico              # Cat mark (16/32/48)
├── icon-192.png / icon-512.png # PWA icons
├── apple-touch-icon.png     # iOS touch icon
├── og.jpg                   # Social preview (1200×630, generated from mascot.jpg)
└── resume.pdf               # Downloadable resume
```
