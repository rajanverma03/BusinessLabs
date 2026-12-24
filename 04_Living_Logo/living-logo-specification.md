# Living Logo specification, version 2

Play it: prototype, Review index, Living Logo. Images of each scene are in `05_High_Fidelity_Design/Live_Scenes`.

## The object
Blue housing, white cap that fades to blue at its base, raised black symbol, white eye, glass dome with a blue rim. Editable model: `08_Assets/3D_Models/keycap-and-service-objects.glb`.

## Role in each section
| Section | What it does | What a press does |
|---|---|---|
| Hero | Floats among loose blocks, tilts towards the pointer | Blocks form a keyboard for about 3 seconds |
| Problem | Blocks move from scattered to ordered as the page scrolls | Moves to the next step |
| Services | Presses, and the next service rises out of it | Next service |
| Work | Small, beside the heading | Bounce and blink |
| AI | Loose papers pass through and come out in order | Next step |
| Why us, quote, approach | Arrives with press, one full turn, blink | Bounce and blink |
| How we work | Assembles in layers, one per stage | Next stage |
| Final call | Fills the screen | Opens the enquiry |
| Enquiry | Gains a layer with each answered step | Continue |
| 404 | Upside down, eye closed | Bounce |

## Rules
- Position comes from a marked place in each section's layout. It is never fixed to a corner.
- Between two sections it travels with the scroll position.
- Press, turn, blink runs once per section. Turn 1.1 s. Blink every 3.2 to 7.4 s.
- Scrolling is never locked. Chapters use CSS sticky positioning.
- Text of the current step is always visible, never delayed by the key.
- It is a real button with a label for what it does in that section.

## Fallbacks
With reduced motion, data saver, 2 GB of memory or less, or no 3D support, the complete page appears with still images of the same scenes. On slow devices the resolution drops automatically.
