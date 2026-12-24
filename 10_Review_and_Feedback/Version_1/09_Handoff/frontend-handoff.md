# Frontend handoff

## What the prototype is
Plain JavaScript and CSS with one library (Three.js, for the key). It is a reference for behaviour, not production code: pages render in the browser and forms send nothing.

`07_Prototype/source`: run `npm install`, then `node build.mjs app`. The result is `dist/index.html`.

| File | Holds |
|---|---|
| `data.js` | All content. Items marked `confirm` need the team |
| `pages.js` | Every page template |
| `style.css` | The whole design system and breakpoints |
| `key3d.js`, `companion.js` | Living Logo |
| `app.js` | Navigation, filters, forms, dialogs |
| `plugin.ts` | Figma importer |

## Building the real site
- Render pages on the server so content and search engines never depend on the 3D key.
- Load `key3d.js` after the page is interactive. Show `keycap-rest-960.webp` until then.
- Case studies, articles and team belong in a content system. Fields follow `data.js`.
- Each optional case study part (quote, measured results) disappears when empty.
- Replace the container queries only if you must support browsers from before 2023.
- Self-host both fonts.

## Forms
- Validate on submit, then again on the server.
- Enquiry answers are kept in the visitor's browser. Files are not. Decide how long to keep them and say so in the privacy policy.
- Files: PDF, Word, images, 10 MB each. Scan on the server.
- Add spam protection that does not need a puzzle.

## Suggested targets, not measured
Largest content under 2.5 s on a mid-range phone. Layout shift under 0.1. Key code under 200 KB compressed.

## Links to connect
Booking: https://book.businesslabs.org/discovery-session/ . LinkedIn: company page. Privacy and terms: existing pages.
