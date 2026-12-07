# Mihir Kapoor – Portfolio

Personal resume/portfolio site. Astro + Tailwind v4, static, deployed on Vercel from `github.com/mihkap185/portfolio` (every push to `main` redeploys).

## Rules
- This repo is personal and has NOTHING to do with Team 254. Never add Team 254 remotes or code. The only 254 branding allowed is the white swoosh logo (`public/logos/254.png`) as an affiliation icon, which the user asked for.
- Team 254 is mentioned ONLY as "Software, FRC Team 254". Never add specifics (subsystems, seasons, robot details, internal info).
- Never put a phone number or email address on the site. Contact goes through the Web3Forms form on `/contact` (delivers to the email registered on Web3Forms).
- Theme: black & white with Team 254 blue `#0070ff` (accent) + Bellarmine blue `#14508f` / `#7aa6d6` (accent-2 / bcp-light). Tokens in `src/styles/global.css`. Static background that scrolls with the page (SVG ribbons + glows down the full page) in `src/components/Background.astro`. Bellarmine seal is grayscale. Dark mode is the default; light mode via header toggle (`html[data-theme="light"]` token overrides in global.css, choice saved in localStorage). Avoid hard-coded colors: use the tokens so both themes work.

## Where things live
- `public/logos/` – real logos (254, Bellarmine seal, Java, Python, WPILib, Git, CARLA, Lichess). Use via `<Icon name="logo:python" />` (one-color, tinted) or `<Icon name="img:bcp.png" />` (full color). Sources: Simple Icons (CC0), Devicon (MIT), team254.com, carla.org, wpilibsuite/branding.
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
