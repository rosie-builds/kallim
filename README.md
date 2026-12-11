# كلّم — Kallim

A bilingual (Arabic / English) English-learning platform for Arabic speakers, built as a demo product for a portfolio: real course structure from **A1 to C1**, a working placement test, interactive exercises with explanations, and progress saved on the device.

**Live:** https://rosie-builds.github.io/kallim/

> **Demo build.** Every learner figure, testimonial, price, teacher and lesson here is sample content written for this piece. There is no backend, no real account and no payment. Progress is stored in `localStorage` on your own device.

## What is in it

- **Arabic-first UI with a full English toggle.** `dir` and `lang` flip at the document level, the Arabic build is RTL end to end, and both languages share one design system.
- **Five levels, 45 lessons.** A1, A2, B1, B2 and C1, each split into three modules with a goal, key phrases and one graded exercise per lesson.
- **A placement test that actually scores.** Ten questions, a live progress bar, then a computed CEFR level (banded by score) with the recommended track and a saved result.
- **Exercises that check.** Multiple choice and fill-in-the-blank, instant checking, a written explanation of *why*, and a retry.
- **Progress that persists.** Completed lessons and the placement result live in `localStorage`; the home page picks up "continue where you left off".
- **PWA.** Manifest, maskable icons, a service worker that precaches the shell and caches pages you visit, plus a dedicated offline page and a 404.
- **Motion with respect.** `framer-motion` reveals are wrapped in `MotionConfig reducedMotion="user"`, and a CSS media query disables the rest.
- **Self-hosted fonts.** IBM Plex Sans Arabic (Arabic) and Manrope (Latin) served as local `woff2` files, no Google Fonts request at runtime.

## Pages

| Route | What it does |
| --- | --- |
| `/` | Hero, how it works, the five levels, a live sample exercise, teachers, results, pricing CTA |
| `/courses/` | Catalogue with level filters, modules and lesson counts |
| `/courses/[level]/` | Level detail: outcomes, full curriculum with per-lesson progress |
| `/lessons/[slug]/` | Lesson page: goal, phrases with text-to-speech, checked exercise, completion, next lesson |
| `/placement/` | The ten-question test and the computed result |
| `/pricing/` | Three plans with a monthly / yearly toggle, plus FAQ |
| `/about/` | The method and the teaching team |
| `/contact/` | Validated contact form (demo, nothing is sent) |
| `/offline/`, `404` | Offline fallback and not-found |

## Stack

Next.js 14 App Router with `output: 'export'` (static, deployed to GitHub Pages under `/kallim/`), React 18, framer-motion, hand-written CSS with design tokens, no UI framework. Images are generated for this build and committed as `webp` under `public/images/`.

```bash
npm install
npm run dev      # http://localhost:3000/kallim/
npm run build    # static export to out/
```

## Screenshots

Captured on the live site at 1440px and 390px, in Arabic and English, after the checks below.

| Home, Arabic (1440) | Home, English (1440) |
| --- | --- |
| ![Home in Arabic](screenshots/home-ar-desktop.png) | ![Home in English](screenshots/home-en-desktop.png) |

| Courses catalogue (1440) | Lesson with checked exercise (1440) |
| --- | --- |
| ![Courses catalogue](screenshots/courses-ar-desktop.png) | ![Lesson page](screenshots/lesson-ar-desktop.png) |

| Placement result (1440) | Pricing, yearly (1440) |
| --- | --- |
| ![Placement result](screenshots/placement-ar-desktop.png) | ![Pricing yearly](screenshots/pricing-en-desktop.png) |

| Home, Arabic (390) | Home, English (390) |
| --- | --- |
| ![Home mobile Arabic](screenshots/home-ar-mobile.png) | ![Home mobile English](screenshots/home-en-mobile.png) |

## Verified on the live build

- Home, courses, a level page, a lesson, placement, pricing, about, contact, 404 and offline all load at 1440px and 390px with no horizontal overflow (`document.scrollWidth` equals the viewport) and no console errors.
- Every image loads; no broken requests in either language.
- The placement test was run end to end twice: all answers wrong scored **0/10 → A1**, all correct scored **10/10 → C1**, and the level persisted in `localStorage`.
- The lesson exercise was answered through the UI: `walked` checked as correct, the explanation appeared, "Complete lesson" stored `{score: 1}` and the page showed the completed state.
- The pricing toggle switched monthly to yearly and recalculated all three plans.
- The signup dialog validated the fields and returned a demo reference (`KLM-XXXX-XXXX`).
- Arabic is RTL end to end, including the header order, arrows and number direction; English flips to LTR with the same layout.

## Notes

- The demo notice appears in the footer, on the courses page, under the pricing table and in the signup dialog.
- The signup dialog returns a demo reference (`KLM-XXXX-XXXX`) generated in the browser; nothing is transmitted.
- Built as an original product; no third-party course content, logos or teacher identities are reproduced.

## The full course (v2)

On top of the 45 lessons, the placement test and the exercises, the platform now ships a complete practice library. Every section is content-complete, and all progress lives in `localStorage`.

| Section | Route | What is in it |
| --- | --- | --- |
| Placement test | `/placement/` | 20 adaptive questions across grammar, vocabulary and reading. Each item is graded A1–C1 by difficulty; a right answer makes the next one harder, a wrong one easier. The result is a CEFR level plus a per-skill breakdown, and it generates the 30-day plan. |
| 30-day plan | `/plan/` | Day-by-day: one grammar topic, one conversation, one reading passage and one vocabulary deck. Days can be ticked off, progress persists, and retaking the test regenerates the plan. |
| Grammar library | `/grammar/`, `/grammar/[slug]/` | **34 topics, A1 to C1, 317 exercises.** Every page: الفكرة في سطر, the rule, a forms table, a wrong/right contrast pair, examples with Arabic, الكلمات الدالة (signal words with a ready sentence each), أخطاء العرب الشائعة with why Arabic causes them, and exercises with the answer and an Arabic "why". |
| Conversations | `/conversations/`, `/conversations/[slug]/` | **40 dialogues in 12 situations, 120 comprehension questions.** Line-by-line Arabic translation toggle, key phrases, role-play mode that hides your side, and 3 questions per dialogue. |
| Reading | `/reading/`, `/reading/[slug]/` | **18 graded passages (A1–C1), 74 questions.** Glossary per passage, main-idea / detail / inference / vocabulary questions, each with an Arabic explanation. All passages are original (see SOURCES.md). |
| Vocabulary | `/vocabulary/` | **8 topic decks, 96 words**, flashcards with a 5-box spaced-repetition schedule. Wrong answers feed the review queue. |
| Pronunciation | `/pronunciation/` | The sounds Arabic speakers mix up, minimal pairs, stress and linking, with browser speech synthesis on every word and line. |
| Travel English | `/travel/`, `/travel/[slug]/` | **10 spoken scripts, 39 exchanges, 78 likely answers.** Airport check-in, security, immigration and customs, the taxi, hotel check-in and a complaint, restaurant, shopping and paying, directions, pharmacy and doctor, emergency. Each: what you say, what they ask back, the likely answers, key phrases, a role-play that hides your lines, and a browser speech check where the browser supports it. |
| Daily drill | `/drill/` | A five-minute mix: due vocabulary, one grammar item, one reading question — different each day. |

SOURCES.md records where the content came from and its licence.

## Screenshots (v2)

| Home, Arabic (1440) | Placement result (1440) |
| --- | --- |
| ![Home](screenshots/home-ar-1440.png) | ![Placement result](screenshots/placement-result.png) |

| 30-day plan (1440) | Grammar topic with an answered exercise (1440) |
| --- | --- |
| ![Plan](screenshots/plan.png) | ![Grammar](screenshots/grammar-exercise.png) |

| Conversation with translation (1440) | Reading passage (1440) |
| --- | --- |
| ![Conversation](screenshots/conversation.png) | ![Reading](screenshots/reading.png) |

| Home, Arabic (390) | Grammar in English (1440) |
| --- | --- |
| ![Home mobile](screenshots/home-ar-390.png) | ![Grammar English](screenshots/grammar-en-1440.png) |

### v2.1 additions

- Travel section in the nav and linked from the home page, plus a home-page strip that points into the library.
- Section headings on `/plan/`, `/placement/`, `/vocabulary/`, `/pronunciation/` and `/drill/` are bilingual.
- A wrong multiple-choice answer now reads "الإجابة الصحيحة: B" instead of a bare number.
- "Say the line" practice on travel, pronunciation and conversation pages, using the browser's speech recognition where it exists (word-overlap check, forgiving). Where it does not exist, the button is not shown and only the listen button appears.

| Travel script with translation (1440) | Travel, mobile (390) |
| --- | --- |
| ![Travel](screenshots/travel.png) | ![Travel mobile](screenshots/travel-mobile.png) |

| Plan in English (1440) | Home in English (1440) |
| --- | --- |
| ![Plan English](screenshots/plan-en.png) | ![Home English](screenshots/home-en-1440.png) |
