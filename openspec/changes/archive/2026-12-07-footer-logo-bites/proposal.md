# Proposal

## Why

Turn the studio’s bite-mark logo into a small surprise at the end of the page. The four supplied SVGs let visitors take bites out of the logo while a short gravity drop makes the pieces feel like physical objects.

## What Changes

- Replace the single static footer logo with five whole logos staged near the existing logo spot. Release them into the full yellow footer to bounce and tumble beneath the navigation and contact layer once the yellow footer is fully visible, with a bottom-edge fallback when the footer cannot fit in the usable viewport.
- Let visitors click, tap, or use the keyboard to bite each logo independently. Its fourth bite removes it from the pile, allowing the remaining pieces to settle again.
- Keep the game playable without physics under reduced motion. Keep the header logo, hero, navigation, contact information, and copyright strip unchanged.
- Shuffle two cyan, two magenta, and one ink logo per game, preserving each piece’s color through its bite stages.
- Play a short crunch on each registered bite, with a mute control. No audio on page load, hover, or bounce.
- Let a moving mouse pointer nudge and spin released logos without taking bites. Dragging and a reset control are out of scope.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `studio-landing`: Replace the static footer logo with a contained, accessible gravity-and-bites game in the shared footer.

## Impact

- Shared footer on `/` and `/design`, the four existing SVG assets, and browser coverage for footer layout, motion, and interaction.
- Add Matter.js for the footer-wide simulation. Use native browser audio for one synthesized sound, without an audio dependency. No route or public API changes.
