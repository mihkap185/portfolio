# Mihir Kapoor – Portfolio

Personal resume/portfolio site. Astro + Tailwind v4, static, deployed on Vercel from `github.com/mihkap185/portfolio` (every push to `main` redeploys).

## Rules
- This repo is personal and has NOTHING to do with Team 254. Never add Team 254 remotes, code, logos or branding.
- Team 254 is mentioned ONLY as "Software, FRC Team 254". Never add specifics (subsystems, seasons, robot details, internal info).
- Never put a phone number or email address on the site. Contact goes through the Web3Forms form on `/contact` (delivers to the email registered on Web3Forms).
- Keep the dark theme tokens in `src/styles/global.css` (`#070a10` bg, `#171f2c` borders).

## Where things live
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
