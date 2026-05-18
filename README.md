# PDF Study Prompt Generator

Static React/Vite MVP for validating 3 prompt-first SEO pages on GitHub Pages.

Live page set:
- `/tools/pdf-study-prompt-generator`
- `/id/ringkas-pdf-ai`
- `/pt-br/resumir-pdf-com-ia`

Important positioning:
- This MVP does not upload or parse PDF files.
- Users must paste text copied from a PDF, journal article, lecture note, or TCC/skripsi excerpt.
- The product output is a prompt pack for ChatGPT / Claude / Gemini, not a fake “AI already read your PDF” result.

## MVP summary

- Target keywords:
  - `pdf study prompt generator`
  - `ringkas pdf ai`
  - `resumir pdf com ia`
- User intent:
  - turn pasted document text into study-ready prompts
  - generate summary / key points / review questions / flashcards
  - local-language study workflows for Bahasa Indonesia and PT-BR
- Core feedback events:
  - `generate_prompt`
  - `copy_output`
  - `export_markdown`
  - `click_example`
  - `language_switch`

## File structure

- `src/App.jsx` — route shell and shared tool UI
- `src/siteData.js` — per-page SEO copy, examples, FAQs, links
- `src/promptBuilder.js` — prompt-pack generation, export, local storage, event helpers
- `src/schema.js` — FAQ + SoftwareApplication JSON-LD
- `src/App.test.jsx` — route, interaction, storage, metadata, export tests
- `public/404.html` — GitHub Pages SPA refresh fallback
- `public/.nojekyll` — disables Jekyll processing on Pages
- `.github/workflows/deploy.yml` — build/test/deploy workflow for GitHub Pages

## Local development

Prerequisites:
- Node.js 20+ recommended
- npm 10+

Install:

```bash
npm install --include=dev
```

Note: in some environments npm may omit devDependencies by default. `--include=dev` ensures Vite, Vitest, and ESLint are installed.

Run locally:

```bash
npm run dev
```

Open the local URL printed by Vite.

## Build and verification

Standard build:

```bash
npm run lint
npm test
npm run build
```

GitHub Pages build with repo subpath base:

```bash
npm run build:pages
```

Verified after the stale-input fix and localization cleanup:
- `npm test -- --run` ✅ (10 tests passed)
- `npm run lint` ✅
- `npm run build` ✅
- `npm run build:pages` ✅

## Latest fix notes

- Fixed the one-step-behind prompt bug by keeping the latest form draft in sync during input changes and building prompt packs from that live draft instead of relying on a potentially stale render snapshot.
- Regression coverage now checks EN / ID / PT-BR flows so regenerated prompts and copy output stay aligned with the newest textarea content.
- Cleaned the most visible mixed-language UI on localized pages, including keyword labels, route-switcher labels, related-page labels, output-language labels, flashcard wording, and the visible validation-events copy.

## GitHub Pages deployment

This repo is already prepared for GitHub Pages SPA deployment:
- `vite.config.js` switches `base` to `/pdf-study-prompt-generator/` when `GITHUB_PAGES=true`
- `public/404.html` writes the original deep-link and redirects to the SPA entry with a query fallback
- `src/routing.js` restores the intended route inside the app, so refresh/404 recovery does not fall back to the English hub
- `public/.nojekyll` keeps Pages from stripping static files
- `public/sitemap.xml` and `public/robots.txt` provide the exact GSC submission path for the 3 launch URLs

Recommended deployment path:
1. Push this repo to GitHub.
2. Enable Pages for the repo and set the build type to `GitHub Actions`.
3. Push to `main` or trigger the included workflow manually.
4. The included workflow runs test + Pages build and deploys `dist/`.
5. Verify the live Pages root plus the 3 target paths in a real browser.

Expected site URL pattern:
- `https://<github-username>.github.io/pdf-study-prompt-generator/`

If you deploy under a different repo name, update `repoName` in `vite.config.js` and the redirect root in `public/404.html`.

## GSC and analytics checklist

After deploy:
1. Add the GitHub Pages URL prefix property to Google Search Console.
2. Submit the three final URLs for indexing.
3. Track page-level impressions for:
   - `/id/ringkas-pdf-ai`
   - `/pt-br/resumir-pdf-com-ia`
   - `/tools/pdf-study-prompt-generator`
4. Wire the event hooks in `trackEvent()` to your analytics destination if needed.
5. Watch these ratios:
   - `generate_prompt / page_view`
   - `copy_output / generate_prompt`
   - `export_markdown / generate_prompt`
   - `language_switch / page_view`

Current event implementation:
- stores the last event in `window.__lastAnalyticsEvent` for testing
- pushes events to `window.dataLayer` if present

## Acceptance checklist

- Exactly 3 pages shipped
- Tool UI is above the fold on every route
- Copy clearly says paste text from PDF instead of upload/parse PDF
- Shared prompt generator supports textarea + document type + output language + tone + output goals
- Copy all + export markdown supported
- FAQ schema + SoftwareApplication schema included
- GitHub Pages subpath refresh fallback included

## Next growth experiments

1. Narrow output defaults if copy rate is weak; start with summary + review questions.
2. Add a lightweight waitlist for real PDF upload / OCR demand.
3. Expand only after ID or BR pages earn impressions and copy behavior validates demand.
4. If PT-BR outperforms ID, launch a dedicated `fichamento` long-tail page next.
5. If ID wins, expand with a Bahasa journal-review page rather than a generic PDF page.
