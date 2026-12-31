# 2026 OS: Last Day Before Shutdown

A pixel-art computer that holds Kunaal's 2026 and switches off at midnight. `docs/WEBSITE_SPEC.md` is the full description; read it and look at `docs/os/` before writing code. Both are kept locally and are not in the repo.

## Stack
Vite + React + TypeScript (strict). Canvas for the desktop, plain CSS, no UI or CSS framework, no router, no backend. Deploy: GitHub Pages.

## Reference
`reference/day.html` (desktop) and `reference/game.html` (level 1) are approved. Never edit them. Port the desktop so it looks and behaves the same; serve the game from `public/game.html` in an iframe.

## Rules
- UI quality comes first. After each screen, screenshot desktop and phone sizes and compare with the reference and `docs/os/`.
- Reuse the pixel font, icons, windows and buttons. No emoji or icon libraries.
- Do not redesign the character, traps, physics or graduation card unless asked.
- Whole-pixel art: dithering and stepped halos are fine; no smoothing.
- No login, database, runtime AI, tracking or external requests.
- All facts live in `src/data/year.ts`. Never invent stories, numbers or skill levels; leave the field empty.
- Never publish phone, email, photos, employer internals or keys.
- Scaffold Vite in a temporary folder and move files in, so nothing here is deleted.
- Say what you tested and what you did not. Commit after each step. Ask before pushing or deploying.
