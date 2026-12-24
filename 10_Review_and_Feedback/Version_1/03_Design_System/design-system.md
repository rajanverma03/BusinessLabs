# Design system

See `Design_system_and_states.png`, or the live page in the prototype under Review index. Values are in `tokens.css`. The complete stylesheet is `07_Prototype/source/src/style.css`.

**The rule:** if it looks like a key, it presses. Rounded corners and a visible edge mean "you can act on this". Information is flat with square corners.

## Type
| Style | Desktop | Tablet | Mobile | Weight |
|---|---|---|---|---|
| Hero | 70 | 52 | 39 (35 below 375 px) | 800 |
| Page title | 68 | 52 | 39 | 800 |
| Heading 2 | 48 | 40 | 33 | 800 |
| Heading 3 | 21 to 28 | same | same | 700 |
| Lead | 21 | 21 | 19 | 400 |
| Body | 17 | 17 | 17 | 400 |
| Small | 15 | 15 | 15 | 400 |

## Colour use
- White text on black, key blue, blue edge and navy only.
- Black text on coral, amber, sky and mint. Never white.
- Logo red is never used for text. Errors use the darker #B8121B.
- Service colours: Software black, AI blue, Design coral, Commerce amber, Consulting white.

## Layout
Content is 1200 wide at 1440, with 120 px margins. From 1024 px up, the right margin is at least 136 px so the docked key never meets content. Section padding is 112, 88 and 64.

## Breakpoints
640 and 1023, with small adjustments at 1180 and 374.
