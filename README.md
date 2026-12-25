# كلّم — Kallim

A bilingual (Arabic / English) English-learning product for Arabic speakers: a real course path from **A1 to C1**, plus the tools that make practice stick — microphone pronunciation scoring, a spaced-repetition review queue, timed level exams, certificates, and a progress dashboard. Everything runs in the browser and saves on the device.

**Live:** https://kallim.vercel.app · **Mirror (GitHub Pages):** https://rosie-builds.github.io/kallim/

> **Demo build.** Learner figures, testimonials, prices and teacher names are sample content written for this piece. There is no backend, no real account and no payment. Progress, review scheduling, exam results and the learner name live in `localStorage` on your own device.

## What is in it

### Learning content

- **Five levels, 63 lessons** (A1 → C1) in 21 modules. Every lesson has one goal, three key phrases with text-to-speech, a graded exercise, and a written explanation of *why*.
- **34 grammar topics** with the idea, the rule, a table, examples, signal words, the mistakes Arabic speakers make, and 10+ exercises each.
- **46 conversations** across 12 situations (travel, hotel, restaurant, work, interviews, bank, pharmacy…), translated line by line with role-play.
- **23 reading passages** (A1–C1) with glossaries and comprehension questions tagged by skill (main idea, detail, inference, vocabulary).
- **12 vocabulary decks** (~150 words) with example sentences, and a real SRS queue on top.
- **10 travel scripts** (what you say, what they ask, what to answer).
- **A placement test** that scores to a CEFR band.

### Working tools

| Tool | What it actually does |
| --- | --- |
| `/pronunciation/` | Web Speech API recognition, word-level diff against the target sentence, a 0–100 score, and green/amber/red chips per word. Graceful fallback: if the browser has no speech API, it asks you to type what you said and scores that instead. |
| `/review/` | Spaced repetition. Due-today queue, “again later”, per-card ease and interval, 10 new cards on demand, deck filter. **Again = 10 minutes, Good = 1 day, then 3, 7, 21…** All in `localStorage` (`kallim:srs2`), with migration from the old key. |
| `/exam/` and `/exam/[level]/` | 15 questions, 15-minute timer, built from that level's own grammar, vocabulary, reading and usage. Result screen with a per-skill breakdown, a review of every wrong answer with the explanation, and the result saved locally. 70% passes. |
| `/certificate/` | Certificate of completion with the learner's name, level, date and a deterministic certificate number. Print stylesheet (`@media print`, A4 landscape) and a **PNG download drawn on canvas**. Unlocks when every lesson in a level is done or its exam is passed. |
| `/dashboard/` | Streak, today's minutes against an adjustable daily goal, last seven days, per-skill mastery, next recommended lesson, best exam score per level, due-review count, and the PWA install prompt. |
| `/search/` | One index across lessons, vocabulary, conversations, readings, grammar and travel. Arabic and English queries, normalised (diacritics, alef/ya/ta-marbuta), ranked with title weighting, filterable by type. |

### Platform

- **Dark mode** that follows `prefers-color-scheme` until you choose, with a three-state toggle (system → light → dark). Colours are tokens (`--ink-rgb`, `--ok`, `--bad`…), so both themes are one palette swap.
- **PWA**: manifest with shortcuts, maskable icons, and a service worker that precaches the shell, fonts and icons, then caches pages and assets as you go. Offline navigation falls back to the cached page or `/offline/`.
- **El Messiri** for Arabic and **Manrope** for Latin, self-hosted as `woff2` (no Google Fonts request at runtime).
- **One codebase, two deployments.** `NEXT_PUBLIC_BASE_PATH` drives `basePath`/`assetPrefix`: empty on Vercel (root), `/kallim` on GitHub Pages. The manifest uses relative URLs so both work.
- Motion respects `prefers-reduced-motion` (framer-motion `MotionConfig` + a CSS guard).

## Screenshots

Mobile (390 px):

| | | |
| --- | --- | --- |
| ![Home](screenshots/v3/home-390.png) | ![Pronunciation score](screenshots/v3/pronunciation-score-390.png) | ![Review answer](screenshots/v3/review-answer-390.png) |
| Home | Pronunciation scoring | Review card |
| ![Exam result](screenshots/v3/exam-result-390.png) | ![Certificate](screenshots/v3/certificate-390.png) | ![Dashboard](screenshots/v3/dashboard-390.png) |
| Exam result | Certificate | Dashboard |
| ![Search](screenshots/v3/search-390.png) | ![Dark mode](screenshots/v3/home-dark-390.png) | ![Mobile menu](screenshots/v3/mobile-menu-390.png) |
| Search | Dark mode | Navigation |

Desktop:

| | |
| --- | --- |
| ![Home desktop](screenshots/v3/home-1440.png) | ![Pronunciation desktop](screenshots/v3/pronunciation-1440.png) |
| Home | Pronunciation |
| ![Review desktop](screenshots/v3/review-1440.png) | ![Dashboard desktop](screenshots/v3/dashboard-1440.png) |
| Review | Dashboard |
| ![Exam desktop](screenshots/v3/exam-1440.png) | ![Certificate desktop](screenshots/v3/certificate-1440.png) |
| Exam | Certificate |

## Pages

| Route | What it does |
| --- | --- |
| `/` | Hero, how it works, the five levels, the tool strip, a live sample exercise, teachers, results, pricing CTA |
| `/courses/`, `/courses/[level]/` | Catalogue with filters; level detail with outcomes and the full curriculum |
| `/lessons/[slug]/` | Goal, phrases with audio, mic practice on the lesson's own phrases, graded exercise, completion, next lesson |
| `/placement/` | Ten questions and a computed CEFR result |
| `/library/` | Everything practice-related in one place |
| `/grammar/`, `/grammar/[slug]/` | Grammar index and topics with exercises |
| `/conversations/`, `/conversations/[slug]/` | Situations, dialogue with translation, role-play |
| `/reading/`, `/reading/[slug]/` | Passages with glossary and skill-tagged questions |
| `/vocabulary/` | Decks and flashcards (links into the review queue) |
| `/pronunciation/` | Mic practice plus the sound guide (minimal pairs, stress, linking) |
| `/review/` | Spaced-repetition queue |
| `/exam/`, `/exam/[level]/` | Mock exams |
| `/certificate/` | Printable / downloadable certificate |
| `/dashboard/` | Progress dashboard |
| `/search/` | Search across all content |
| `/plan/`, `/travel/`, `/pricing/`, `/about/`, `/contact/` | Study plan, travel scripts, plans and FAQ, method, contact form |
| `/offline/`, 404 | Offline fallback and not-found |

## Stack

Next.js 14 App Router with `output: 'export'` (fully static), React 18, framer-motion, hand-written CSS with design tokens. No UI framework, no backend, no database. Icons and images are generated for this build and committed under `public/`.

```bash
npm install
npm run dev                                    # http://localhost:3000/
NEXT_PUBLIC_BASE_PATH=/kallim npm run build     # GitHub Pages build
npm run build                                  # Vercel / root build → ./out
npx serve out
```

## Verification

Every feature above was driven in real Chrome (headless, 390 px and 1440 px) before shipping: mic scoring with a mocked recogniser (exact sentence → 100%, a partial one → 87% with the two wrong words flagged), the review queue writing intervals to `localStorage`, a full exam run to a result screen, the certificate PNG downloaded and inspected, the service worker precaching and a page loading with the network off, and both themes rendered. Screenshots in `screenshots/v3/` come from that run.
