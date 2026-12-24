# Business Labs, Phase 06, version 2

Start here.

| You want to | Open |
|---|---|
| Click through the website | `07_Prototype/index.html` in Chrome, Safari or Edge |
| See every page and state in a list | Prototype, footer, "Review index" |
| See the 3D story as images | `05_High_Fidelity_Design/Live_Scenes` |
| Watch and slow down the Living Logo | Prototype, "Review index", "Living Logo" |
| Edit the design in Figma | `05_High_Fidelity_Design/Figma_Importer`, steps below |
| Look at flat images | `05_High_Fidelity_Design/Desktop`, `Tablet`, `Mobile` |
| Know what the business must confirm | `10_Review_and_Feedback/business-verification.md` |
| Build the site | `09_Handoff/frontend-handoff.md` |

"Show review notes" in the footer marks everything that still needs confirmation. The notes are off by default.

Version 1 is kept in `10_Review_and_Feedback/Version_1`.

## Put the design into Figma
1. Open the Figma desktop app and the file "Business Labs Phase 06 Website Design" (already created, with empty pages): https://www.figma.com/design/KRbhArmRgVBtS0TnaU5cYJ
2. Menu: Plugins, Development, Import plugin from manifest. Choose `05_High_Fidelity_Design/Figma_Importer/manifest.json`.
3. Run "Business Labs importer" and press "Build the design". Leave the window open until it finishes. If you already ran the version 1 importer, remove its frames first or use a new file.

The importer only adds. It never changes or deletes what is in the file. Running it twice adds a second copy below the first.

**Status:** the importer passes a type check against Figma's plugin definitions and was run in a simulated Figma, where its 100 screens were compared with the originals. It has not been run inside Figma itself.
