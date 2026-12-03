# AGENTS.md

Guide for AI coding agents working in this repository.

## Project

The official website of Sophisticated Software and Hardware Systems, served by GitHub Pages at <https://sophisticatedsys.com>.

- Static site, no build step: plain HTML, CSS and a little JavaScript. `.nojekyll` turns off Jekyll.
- `CNAME` holds the custom domain `sophisticatedsys.com`. Don't change or remove it.
- Pages deploys from the `main` branch, at the root.

## Layout

| Path | Content |
|---|---|
| `index.html` | The landing page, in English |
| `pt-br/index.html` | The same page in Brazilian Portuguese; keep both in sync |
| `privacy/`, `pt-br/privacidade/` | Privacy policy in both languages; keep both in sync |
| `leitor-gmail/` | Terms of use and privacy policy of the leitor-gmail app, in Portuguese; Google links to it from the app's consent screen |
| `404.html` | Page not found, in both languages |
| `assets/fonts/` | Self-hosted Inter and Outfit, with their licenses |
| `assets/lang.js` | Remembers the language picked in the menu |
| `assets/style.css` | All styles; the colors are CSS variables in `:root` |
| `assets/flow.js` | Plays the example workflow animation |
| `assets/contact.js` | Sends the contact form to a Google Apps Script |
| `assets/consent.js` | Cookie consent; loads Google Tag Manager only after the visitor accepts |
| `robots.txt`, `sitemap.xml` | Files for search engines |
| `assets/logo.png`, `assets/favicon.png` | Official logos; `logo-nav.png`, `icon-192.png`, `apple-touch-icon.png`, `og-*.png` and `/favicon.ico` are derived from them |
| `LICENSE` | All rights reserved, except where indicated; list any third-party material here |
| `.claude/skills/cognitive-ergonomics/` | The mandatory pre-commit rewrite of human-readable text |
| `.claude/agents/cognitive-ergonomics.md` | The subagent that runs it |
| `.claude/skills/update-privacy-policy/` | Keeps the privacy texts in line with what the site does; run it when a change affects visitors' data |
| `.claude/agents/privacy-policy-update.md` | The subagent that runs it |
| `.claude/skills/check-personal-data/` | The mandatory pre-commit leak check |
| `.claude/agents/personal-data-check.md` | The subagent that runs it |

## Asset versions

GitHub Pages lets browsers cache assets for 10 minutes. When you change a CSS or JS file in `assets/`, change its `?v=` number in every HTML page that links it, so browsers fetch the new file along with the new page.

## Brand

- Use only the official palette defined in `assets/style.css`: Primary Dark `#160A1F`, Magenta Core `#D10075`, Tech Purple `#7E26C1`, Hardware Glow `#B979ED`, Cyber Cyan `#2EB7D8`, Executive Silver `#F4F5F8`, Text Dark `#221C26`, Text Muted `#6F6B75`, plus white and `#E3E4EA` for backgrounds and borders.
- Outfit (600) for headings, Inter for body text.
- Text over any background must meet WCAG contrast: 4.5:1 for normal text, 3:1 for large text.
- The layout must work at phone width without horizontal scrolling.

## Rules for every commit

This repository is **public**. Everything committed, including git metadata and image metadata, is published on push.

1. **Run the cognitive ergonomics rewrite before every commit.** Stage your changes first. In Claude Code, call the `cognitive-ergonomics` skill with the changed files and the draft commit message (it runs on Claude Opus 5.5 at medium effort) and wait for its report. Other agents must follow [`.claude/skills/cognitive-ergonomics/SKILL.md`](.claude/skills/cognitive-ergonomics/SKILL.md) by hand.
2. **Review what the rewrite changed.** Your own changes are staged, so `git diff` shows only its edits. Stage what you keep, undo the rest with `git restore <file>`, and use the commit message from its report. Settle the open questions the report lists, or ask the user.
3. **Then run the personal data check** on the final version. In Claude Code, call the `check-personal-data` skill (it runs on Claude Opus 5.5 at high effort). Other agents must follow the procedure in [`.claude/skills/check-personal-data/SKILL.md`](.claude/skills/check-personal-data/SKILL.md) by hand. A BLOCK means do not commit; a WARN needs the user's confirmation.
4. **Sign every commit** with `git commit -S`.
5. Commit or push only when the user asks.
6. Never commit secrets, `.env` files, or local settings such as `.claude/settings.local.json`.
