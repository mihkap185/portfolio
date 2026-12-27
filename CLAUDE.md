# Mihir Kapoor – Portfolio

Personal resume/portfolio site. Astro + Tailwind v4, static. Live at https://mihirkapoor.pages.dev (Cloudflare Pages, Git-connected to `github.com/mihkap185/portfolio`; every push to `main` redeploys; build `npm run build`, output `dist`, env `NODE_VERSION=24`). Older Vercel deploy at mihirkapoor.vercel.app may still exist.

## Rules
- This repo is personal and has NOTHING to do with Team 254. Never add Team 254 remotes or code. No Team 254 logo and no Bellarmine seal: both were removed in Dec 2026 (legal cleanup) and only come back if the owner gives permission.
- Team 254 is mentioned ONLY as "Software, FRC Team 254". Never add specifics (subsystems, seasons, robot details, internal info).
- Never put a phone number or email address on the site. Contact goes through the Web3Forms form on `/contact` (delivers to the email registered on Web3Forms).
- Design (Dec 2026, via the startup-site-design skill, "dark photograph" direction): black utility strip + nav, full-width rendered hero (`src/scripts/hero.js`: chessboard hall + lit knight, rendered with `src/scripts/gl.js`), small pictures are objects printed as boards of squares (`src/scripts/objects.js` + `tone.js`: robot, car, laptop, knight, MK mark, logos). Two worlds: black ink sections and near-black page sections. Dark only (light mode removed at user's request). Home page background: `src/components/Decor.astro` (very dim code blocks + large square-printed chess pieces UNDER the content; code must never resemble robot code: chess search, knight moves, generic web code) and chessboard edge strips (`src/components/BoardEdge.astro`, drawn in Layout) under the hero, between home sections, under the Projects/Contact headers and above the footer on every page. One accent: Team 254 blue `#0070ff` (Bellarmine blue `#7aa6d6` only for the Bellarmine name). Nothing bold, no radius except pill buttons. Tokens in `src/styles/global.css`.

## Robustness and motion (Dec 2026)
- Hero: `public/hero-poster.jpg` / `hero-poster-m.jpg` (stills of the 3D scene) sit behind `#hero`; the canvas fades in once its first frame draws. `gl.js` returns null on any failure, falls back to the still on context loss, lowers quality then freezes on slow devices, and drifts the camera toward the pointer on desktop (`parallax`). Re-capture the posters if the scene changes.
- Square pictures load through `src/scripts/pictures.js` (`lazyPictures`): drawn only near the viewport, one per frame, each in try/catch, then "printed in" square by square when on screen. Never draw pictures in a way that can throw before other page code (it used to break everything after the hero, incl. the contact form).
- Animations live in `src/styles/global.css` (hero-in, live-dot, scroll-cue, tile hover line, timeline scan) and all switch off under prefers-reduced-motion. `.logo-mask` is global. SVG logos need width/height attributes (Firefox draws viewBox-only SVGs at 0x0).
- Only high-quality projects go on the Projects page (user's rule). Next Period was removed from here on purpose; it stays on GitHub.

## Where things live
- `public/logos/` – real logos (WPILib, Git, CARLA, Lichess). Use via `<Icon name="logo:git" />` (one-color, tinted). Sources: Simple Icons (CC0), carla.org, wpilibsuite/branding. Java and Python use plain icons in `public/icons/` because Oracle restricts its logo and Python's may not be altered (the site redraws logos in squares). Git's logo needs its credit on `/privacy`.
- `src/data/profile.ts` – all personal text: name, headline, intro, experience, education, skills, interests, links, Web3Forms key.
- `src/content/projects/*.md` – one file per project (see `_template.md` for fields). Files starting with `_` are ignored.
- `src/assets/` – photo and project screenshots (`src/assets/projects/`).
- `src/pages/` – `index.astro` (home/resume), `projects.astro`, `contact.astro`.

## Adding a project
1. Copy `src/content/projects/_template.md` to `src/content/projects/<slug>.md` and fill in title, description, tech, date, and optional image/github/demo.
2. Optional screenshot: put it in `src/assets/projects/` and reference it as `../../assets/projects/<file>`.
3. `npm run build` to check, then commit and push.

## Commands
- `npm run dev` – local preview at http://localhost:4321
- `npm run build` – production build (must pass before pushing)
