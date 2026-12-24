# Frontend handoff

## What the prototype is
Plain JavaScript and CSS with one library (Three.js, for the key). It is a reference for behaviour, not production code: pages render in the browser and forms send nothing.

`07_Prototype/source`: run `npm install`, then `node build.mjs app`. The result is `dist/index.html`.

| File | Holds |
|---|---|
| `data.js` | All content. Items marked `confirm` need the team |
| `pages.js` | Every page template |
| `style.css` | The whole design system and breakpoints |
| `world.js` | The live 3D world: key, blocks, service objects, papers |
| `story.js` | Turns scroll position into 3D scenes |
| `app.js` | Navigation, filters, forms, dialogs |
| `plugin.ts` | Figma importer |
| `blender/` | Scripts that build the models and still images |

## Building the real site
- Render pages on the server so content and search engines never depend on the 3D key.
- The page works fully without 3D. Load the 3D layer after the page is interactive and add the class `live` to the body when it is ready.
- Serve the images and the 3D model as separate files. The prototype packs everything into one 3.9 MB file only so it opens anywhere.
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
Largest content under 2.5 s on a mid-range phone. 60 frames per second on a recent laptop and 30 on a mid-range phone.

## Links to connect
Booking: https://book.businesslabs.org/discovery-session/ . LinkedIn: company page. Privacy and terms: existing pages.
