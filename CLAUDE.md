# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A single-page personal promotion/introduction homepage (Korean). Purely static: no build step, no package manager, no backend, no database. Keep it that way — the owner explicitly wants an intro page only, with no DB integration. Contact is via `mailto:` and external social links, not a form.

## Deployment

Vercel is connected to the GitHub repo `https://github.com/sirasonea/1page` (branch `main`) and deploys automatically on every push. When the owner asks to "deploy" (배포) or "push" (푸시), the job is only: commit and `git push origin main` to GitHub. Never run the Vercel CLI, deploy anywhere else, or enable GitHub Pages. Git auth is set up through GitHub CLI (`/opt/anaconda3/bin/gh`, `gh auth setup-git`), so `git push` needs no credentials.

## Running

Open `index.html` directly in a browser, or serve the folder for a closer-to-production check:

```bash
python3 -m http.server 8000
```

There are no tests, linters, or build commands.

## Structure

- `index.html` — all content. Sections in order: `#home` (hero), `#about`, `#skills`, `#projects`, `#career`, `#contact`. Text is placeholder (홍길동, example.com, generic social URLs) meant to be replaced with the owner's real details.
- `css/style.css` — all styling. Colors/spacing live in `:root` CSS variables; dark mode overrides them under `[data-theme="dark"]`. Breakpoints at 900px and 720px (mobile hamburger menu below 720px).
- `js/main.js` — vanilla JS, no dependencies: theme toggle (persisted in `localStorage`, falls back to OS preference), mobile menu, scroll-reveal via `IntersectionObserver`, active-nav highlighting, back-to-top button.

## Conventions that span files

- Nav links in `index.html` must match `main section[id]` ids; `main.js` uses those ids to highlight the active menu item.
- Add `class="reveal"` to any element that should fade in on scroll — `main.js` observes every `.reveal` and adds `.is-visible`. The hidden state is scoped to `html.js` (set by `main.js`), so content stays visible if JS fails to load — keep that guard.
- Project thumbnails are CSS gradients driven by an inline `--hue` custom property; swap them for `<img>` when real screenshots exist. The hero avatar likewise is a placeholder `div.avatar` to be replaced with `images/profile.jpg`.
- The only external resource is the Pretendard web font from jsDelivr CDN.
