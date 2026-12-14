# Zdravo — Learn Serbian (Latinica & Ćirilica)

The Zdravo learning app, split from the single-file
`zdravo_learn_serbian_fixed.html` into separate HTML, CSS, JS and data files.
This is the **sidebar layout** with Learn / Stories / Grammar / Verbs & Cases /
Rečnik / Flashcards / Alphabet / Practice / Profile.

## Run it

Open `index.html` in a browser (double-click works — no build step or local
server required).

React, Tailwind and the app code are all local (`js/vendor/`), and the Nunito
font is vendored in `css/fonts/`, so the default experience runs fully offline.
Only the temporary preview themes fetch their fonts from Google Fonts, when
selected. Progress is stored in `localStorage`.

At desktop widths (≥1024 px) navigation is the left sidebar + Daily Goal card;
on smaller screens it becomes a bottom tab bar. The main column shows the
“Up Next” card, level filters and the star path.

## First run & interface language

On the first visit Zdravo asks **“Do you speak English or Serbian?”** in both
languages. Choosing English opens the Serbian course with an English
interface; choosing Serbian opens the English course with a Serbian
interface. The choice is stored with the progress and can be changed any time
under Profile → Course Direction.

The interface language follows the course direction throughout: navigation,
the Learn path, Profile, Practice, Flashcards, Rečnik, Stories and Alphabet
labels all switch language. Grammar and Verbs & Cases are reference tabs: their
chrome is translated, while the grammar explanations and linguistic reference
prose stay in English.

## Inverse course (English for Serbian speakers)

**Profile → Course Direction** toggles between:

* **Srpski kurs** — the original Serbian course (English interface).
* **Engleski kurs** — the inverse course: Serbian is the working language and
  English is the target.

The inverse course covers the **whole syllabus: 55 units / 440 lessons**, with
all unit and lesson titles translated into Serbian.

* Unit 1, Lesson 1 (“Zdravo i dobar dan” / “Hello & Good Day”) is hand-written
  with bespoke Serbian prompts and grammar notes.
* Every other lesson is mirrored from the existing bilingual syllabus. Each
  source phrase is reused, and the lesson’s exercise count and phrase coverage
  are preserved (6,631 exercises in total).
* Generated lessons use a Serbian bilingual gloss
  (`„English” na srpskom znači „Srpski”.`) as their grammar note.
* Every prompt, hint, answer option, feedback line and lesson button is in
  Serbian; English is the target answer language.
* Prompt audio plays the **Serbian source** (so it does not reveal the English
  answer); listening exercises and answer feedback use an **English voice**.
  The script toggle still works for the Serbian source text.
* Serbian-script exercises are replaced with English multiple-choice items,
  because script recognition is not a target-language skill in an English
  course.
* Where a phrase contains a slash alternative or a parenthetical register note
  (`formal`, `informal`), the generator falls back to multiple choice instead
  of word-bank/listening so the prompt and audio stay unambiguous.
* Hearts are unlimited inside the English course, so the Serbian-course
  heart-recovery modal does not interrupt a lesson.
* The original Serbian course, progress and navigation are untouched and can
  be reached by switching back.
* Rečnik and Flashcards follow the active course: the Serbian course shows
  Serbian → English entries, while the English course shows English → Serbian
  entries. Grammar and Verbs & Cases are still Serbian-course reference tabs
  and remain in English for now.

## Folder layout

```
zdravo-2026-12-10/
├── index.html                    Markup shell + ordered script tags
├── favicon.svg                   Snake mascot favicon
├── README.md
├── css/
│   └── styles.css                Theme tokens (light/dark), base + primitives
├── data/
│   ├── achievements.js           Achievement definitions (badges)
│   ├── alphabet.js               Serbian alphabet (30 letters)
│   ├── curriculum.js             A1–C2 units, lessons and exercises
│   ├── grammar-reference.js      Cases, aspects, clitics, tenses, quiz
│   ├── roleplay-scenarios.js     Branching stories & kafana dialogues
│   ├── verbs-and-cases.js        Verb tables + case declension table
│   ├── inverse-course.js         English course, full syllabus (Serbian-medium)
│   └── progress-backup.example.json   Saved-state schema example (JSON)
├── tools/
│   ├── check-data.js             Node data-integrity checks (see below)
│   └── test-lib.js               Unit tests for text/hotkey/storage helpers
└── js/
    ├── vendor/                   Vendored React 18.3.1 + Tailwind Play CDN
    ├── tailwind.config.js        Tailwind CDN theme (semantic tokens, fonts)
    ├── main.js                   Mounts <App /> into #root
    ├── app.js                    App state, header/sidebar layout, path
    ├── core/
    │   └── storage.js            localStorage, streaks, heart regeneration
    ├── lib/
    │   ├── react-hooks.js        Shared React hook shortcuts
    │   ├── utils.js              Hotkey helpers, shuffle, part-of-speech
    │   ├── text.js               Latinica ↔ Ćirilica, text normalisation
    │   └── speech.js             Web Speech API controller
    └── components/
        ├── icons.js              Inline SVG line-icon set
        ├── core-ui.js            Mascot, bilingual text, speak button
        ├── heart-recovery-modal.js
        ├── lesson-player.js      Exercise runner
        ├── alphabet-view.js      Alphabet chart + practice quiz
        ├── practice-hub.js       Mistake drills + custom exercises
        ├── verb-case-tables.js   Verb/case reference
        ├── profile.js            Profile, stats and settings
        ├── stories-roleplay.js   Stories & kafana roleplay
        ├── grammar-reference.js  Grammar guide + quick check
        ├── recnik-search.js      Vocabulary search
        └── flashcards.js         Spaced-repetition flashcards
```

## Where the content lives

All learning content is plain JS data in `data/*.js` — edit the arrays/objects
and refresh the page.

The files are JS data modules (not `.json`) on purpose: browsers block
`fetch()`/ES-module loading of local `.json` files when a page is opened with
`file://`, so a JSON-only setup would require a local web server. The JS files
keep the app double-clickable.

`data/progress-backup.example.json` documents the exact shape of the state the
app saves under the `zdravo_state_v1` localStorage key (useful for manual
backups or tooling).

After editing any `data/*.js` file, run `node tools/check-data.js`: it rebuilds
both courses and verifies the 55/440/6,631 counts, unique lesson/exercise IDs,
answers present among their options, word-bank tiles covering the answer,
fill-in-the-blank reconstruction and roleplay `next` links. It exits non-zero
on failure, so it can gate content changes. `node tools/test-lib.js` runs the
unit tests for transliteration, text normalisation, hotkeys, heart
regeneration, state sanitising and the backup parser.

Profile → **Backup & Restore** downloads that state as a JSON file and imports
it back after validating and normalising it. If the browser refuses to write
to localStorage, the app shows a warning instead of failing silently.

## Styling & themes

The interface is a Duolingo-inspired bright system with blue as the primary
colour: white cards on a light-grey canvas, chunky rounded buttons, and Nunito
throughout.

Palette: `#1CB0F6` blue · `#0A76B0` deep blue · `#FFC800` gold · `#8B44D6`
purple · `#FF4B4B` red · `#4CAF00` green · `#4B4B4B` eel grey · `#F7F7F7`
polar canvas. Deeper shades are used behind white text so buttons and unit
banners stay WCAG AA readable.

The header and mobile tab bar are white, primary actions use a blue Duolingo
button with a hard bottom edge, and the Daily Goal card is a light-blue block
with a yellow XP chip. Unit trees rotate through blue, purple, red and gold
banners, each with a matching tinted path and coloured connectors.

Colours are **semantic tokens**, not raw Tailwind palette classes:

* CSS variables live in `css/styles.css` under `:root` (light) and
  `html.dark` (dark).
* `js/tailwind.config.js` maps tokens such as `canvas`, `surface`, `line`,
  `ink`, `brand`, `accent`, `success` and `danger` onto those variables.
* Components use them as `bg-surface`, `text-ink-muted`, `border-line`,
  `bg-brand-soft`, etc.

To retheme the app, change the RGB channel values in the two blocks in
`css/styles.css` — every screen follows. Night mode is the `dark` class on
`<html>`, toggled from the header or Profile.

### Temporary theme preview

The palette button in the header opens six looks: **Duolingo Blue** (default),
**Spotify**, **Airbnb**, **Linear**, **Headspace** and **Calm**. Every preview
theme includes both a light and dark variant; the night-mode toggle switches
between them. The choice is stored separately under `zdravo_theme_preview` so
it does not affect progress or backups. Preview-theme fonts are fetched on
demand, so the default theme only loads Nunito. To remove the preview later,
delete the `TEMPORARY THEME PREVIEW`
blocks in `css/styles.css`, the `THEME_PREVIEW_OPTIONS`/`THEME_FONT_FAMILIES`/picker
code in `js/app.js`, and the `zdravo_theme_preview` read in `index.html`.

## Hotkeys

| Where | Keys |
| --- | --- |
| Anywhere | `Alt+1` … `Alt+9` switch tabs (Learn, Stories, Grammar, Verbs & Cases, Rečnik, Flashcards, Alphabet, Practice, Profile) |
| Lesson | `1–9` pick an answer, `Enter` check / continue, `Backspace` undo a word, `R` replay audio, `Esc` exit |
| Stories | `1–4` pick a reply, `Enter` restart when finished |
| Grammar quick check | `1–3` pick an answer, `Enter` check / next |
| Alphabet drill | `1–4` pick an answer, `Enter` check / next |
| Heart modal | `1–4` pick an answer, `Enter` check / next, `Esc` close |

The English course uses the same lesson shortcuts; its lesson UI is in Serbian
(`Proveri`, `Nastavi`, `Pusti audio`, `Spori režim`).

Listening exercises include a **“Can’t listen right now”** button. It hides
listening questions for 15 minutes, both in the current lesson and in lessons
started during that window, and the pause is stored in saved progress.

## Notes on the split

* JSX is precompiled to plain `React.createElement(...)` calls, so Babel is no
  longer loaded in the browser. React/ReactDOM and the Tailwind Play CDN are
  vendored in `js/vendor/` (see its README for versions and licences).
* Scripts are classic (non-module) scripts loaded in dependency order; each
  module exposes its functions/constants globally, exactly as the original
  inline script did.
* The layout, curriculum and content come from `zdravo_learn_serbian_fixed.html`
  (the version that matches the sidebar design). The keyboard shortcuts from the
  newer “fixed_hotkeys” build were carried over.
