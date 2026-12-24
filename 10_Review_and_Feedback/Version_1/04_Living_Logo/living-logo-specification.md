# Living Logo specification

Play it in the prototype: Review index, Living Logo. Storyboard frames are in `Storyboard`. Code: `07_Prototype/source/src/key3d.js` (the object and its motion) and `companion.js` (placement and triggers).

## The object
White rounded key, thin blue outline on the top face, black symbol, white eye, thin blue base. Built from the vector symbol, so proportions are exact. The eye is a separate part and is the only part of the symbol that moves by itself.

## Sequence, 1250 ms
| Time | What happens | Easing |
|---|---|---|
| 0 to 170 | Cap travels down 0.2 of its half-width. Shadow tightens | Ease out, cubic |
| 170 to 230 | Held | |
| 210 to 880 | One full turn on the vertical axis | Ease in and out, cubic |
| 230 to 480 | Cap springs back up | Ease in and out, cubic |
| 790 to 1010 | Eye closes to 7% height and opens | Sine |
| 860 to 1250 | Small settling dip | Sine |

Press only: 420 ms. Blink only: 240 ms.

The next section's panel rises 26 px over 620 ms as it enters the screen. It is started by its own position, not by the key, so it can never be held up. Text is visible the whole time.

## States
| State | Behaviour |
|---|---|
| Hero | Full size in its place on the keyboard drawing. Home and About only |
| Travelling | Moves and shrinks with the scroll position. Reversible |
| Docked | Fixed. Shows the section name below it on desktop |
| Idle | Floats 3.5% over 5.2 s. Blinks every 4.2 to 8.4 s |
| Pressed by the visitor | Presses and moves to the next section. At the end, returns to the top |
| Hidden | While a menu or dialog is open |

## Placement
| Width | Position | Drawing area |
|---|---|---|
| 1024 and up | 22 px from the bottom, at the right edge | 136 px (key about 84) |
| Below 1024 | In the header, left of the menu button | 74 px (key about 46) |

Checked at 1440, 1180, 1024, 768, 390 and 360 on every page: the docked key covered no text, link, button or field.

## Triggers
- A section is entered when it crosses a line 38% down the screen.
- Full sequence once per section per page view. Returning: press only.
- At least 1.8 s between sequences.
- Above 4 px per ms the visitor is skimming: blink only.
- Enquiry: press on each step, full sequence on confirmation.

## Section roles
Hero introduces. Problem points to the choices. Services shares its form with the service keys. Work marks the change to stories. AI is a white key on blue. About returns to full size. Contact and enquiry respond to progress.

## Accessibility and performance
- `prefers-reduced-motion`: a still image, no float, turn or panel movement.
- Still image also when the device reports 2 GB of memory or less, data saver is on, or 3D is unavailable or lost.
- It is a real button with a label such as "Go to next section: Work".
- Floating is a CSS animation. The 3D scene draws only during a press, turn or blink.
- Nothing listens to the wheel or touch, so scrolling cannot be blocked.
