# Tasks

## 1. Playable static footer

- [x] 1.1 Add a dedicated footer game component with three logo buttons, the four bundled SVG stages, stable play-area sizing, and independent bite counts. Verify with browser tests that three activations change only the chosen logo in order and the fourth removes it without shifting the footer.
- [x] 1.2 Add accessible labels, play instructions, visible focus, and focus handoff on removal. Verify keyboard and touch play, including removing the last piece, and verify that the sitemap, contact links, and default header logo still work on `/` and `/design`.

## 2. Gravity and responsive behavior

- [x] 2.1 Add Matter.js and map three bounded bodies to the existing buttons. Verify that a short drop produces a reachable pile and that removing a supporting logo lets the pieces above it fall and settle again.
- [x] 2.2 Gate release on footer visibility below the fixed header, with the bottom-edge fallback for short viewports. Verify no movement on partial entry for a fitting footer, release once when eligible, no replay on repeated scrolling, and contained behavior after resizing.
- [x] 2.3 Keep the game static with reduced motion, stop work offscreen or at rest, and clean up on unmount. Verify with Playwright that reduced motion prevents the drop without disabling bites and that switching to reduced motion during play preserves bite progress. Update the motion guidance in `docs/design-system.md` and verify that `/design` renders it.

## 3. Bouncier pile and mouse nudges

- [x] 3.1 Tune the staged drop and bounded physics for visible rebounds and rotation. Add browser coverage for bounce and tumble before settling at desktop and narrow widths.
- [x] 3.2 Add directional mouse sweeps that wake and spin released logos without taking a bite. Verify that a parked mouse does not sustain motion, clicking still takes one bite, and touch and reduced-motion pointers do not push the pile. Document the optional mouse interaction in the design guide.

## 4. Full-footer arena, color, and sound

- [x] 4.1 Expand the responsive arena to the full yellow footer and stage five logos near the original spot. Test travel out of the launch area, resize without replay, and protected link and contact interactions.
- [x] 4.2 Shuffle the cyan, magenta, and ink mix once per game. Verify no yellow, stable colors throughout bites, and the unchanged header logo.
- [x] 4.3 Add a synthesized crunch and a mute button. Verify exactly one sound per enabled bite, no sound on mute or pointer motion, and continued play when audio is unavailable. Update the design guide for the full-footer game.

## 5. Integration checks

- [x] 5.1 Run `npm run lint:css`, `npm test`, `npm run build`, and `npm run test:browser`. Visually check the drop at desktop and narrow viewport widths, including that all surviving logos remain reachable and the footer links and copyright strip stay in place.
