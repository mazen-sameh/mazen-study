# Study — Term 1 revision app (Grade 11)

A small, phone-first web app for revising the Term 1 learning outcomes. It opens fast, works offline, and needs no sign-up.

## How to open it

- **Easiest:** open `index.html` (double-click). Everything works without a server.
- Or put the folder on GitHub Pages or any static host, open the link on your phone, and add it to the home screen.

## Installing it as an app (PWA)

On GitHub Pages or any HTTPS host: open the link in Chrome on Android, then the menu, then "Install app" (or "Add to Home screen"). The app opens in standalone mode and works offline after the first visit (service worker in `sw.js`, `manifest.webmanifest`, and `icons/`).
Opened straight from `index.html` without a server, everything works except installing and offline caching.

## Files

| File | What it does |
|---|---|
| `index.html` | The single page; you should not need to touch it |
| `app.js` | App logic (screens, saving, grading) |
| `styles.css` | Look and colours |
| `data/subjects.js` | **The content file** — the whole curriculum lives here |

## The content

39 LOs from your six Term 1 documents: Chemistry (7), Physics (7), Mathematics (5), Mechanics (5), Biology (7), Earth Science (8).
Each LO's code, title, week, concepts, skills and essential question are the document's own text, kept exactly as printed. The key-point summaries and the questions are written from that LO's own concepts and skills.

Each subject has its own colour, and the ring on the home screen is split into one segment per subject in that subject's colour, filling as you tick LOs off.

## Data shape

```js
{
  id: "chem-2-01",            // permanent — progress is keyed to it, do not change
  code: "CH.2.01",
  week: "Week 01 - Week 02",
  title: "The LO's title",
  outcome: "The learning outcome text from the document",
  subCodes: ["HSS-Bi 2.02.04"],   // optional
  concepts: ["..."],              // optional
  skills: ["..."],                // optional
  essentialQuestion: "...",       // optional
  summary: ["key point 1", "key point 2"],
  note: "A note about the document",  // optional
  questions: {
    easy:   [{ q: "Question", answer: "Answer", hint: "Hint" }],
    medium: [ ... ],
    hard:   [ ... ]
  }
}
```

- Question types: a question with `options` + `correct` is multiple choice and is graded instantly; a question with `accept` is a short answer graded against the list (numbers are matched leniently); a question with neither is a self-check, and the page says so.
- Any optional field that is missing simply hides its section.
- Wrap formulas and number sequences in `[[ ]]` so they render left to right inside the sentence (example: `[[2, 8, 7]]`).
- To add a subject: add an entry to `subjects` in the same shape.

## Progress

- Saved automatically in the browser (localStorage) under the key `mazen-study-v1`, and it survives closing the page.
- It belongs to that browser and device: opening the app in another browser, or clearing site data, starts over.
