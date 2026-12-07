# Design

## Context

`Footer` is mounted by `SiteShell` on `/` and `/design`. The launch area sits beside the footer links, with those links above the launch area on narrow screens. The yellow panel ends before `Copyright`, and the fixed header reduces the usable viewport. See the proposal and delta spec for the behavior this change introduces.

## Goals / Non-Goals

- Keep the game isolated from footer layout, link targets, and the existing header logo. Preserve native button interaction even when the simulation is not running.
- Tune a short fall with visible rebound and rotation, plus a mouse sweep that can wake a settled pile. Do not add grabbing, dragging, or collision masks for individual bites.

## Decisions

- **A dedicated footer game component.** `Footer` supplies the visibility target and renders the game in a reserved responsive stage, using existing design tokens. Render each logo as an HTML button containing a decorative SVG image; these are actions, unlike the linked header logo. Keep each surviving button's identity stable across bites. Give the game a name, show a short play instruction and mute control, and expose each button's remaining bites without adding visible text to the artwork. When a focused piece is removed, focus the next surviving piece in DOM order (or the previous one if needed), or the stage when empty.
- **Swap bundled assets rather than editing paths.** Import `PANETONELOGO_completa_1.svg`, `PANETONELOGO_vetor.svg`, `PANETONELOGO_mordida_3.svg`, and `PANETONELOGO_mordida_4.svg` as Vite asset URLs, indexed by bite count. All four share the same viewBox. Keep artwork separate from the shared `Logo` component and use independent bite counts keyed by piece ID. Only bite four removes the piece and its body; earlier bites change the image without disturbing the pile.
- **Release from real viewport geometry.** Observe the yellow footer, not the logo or copyright, and account for the fixed header when deciding if it fits. For a fitting footer, require both panel edges inside the usable viewport, with a small tolerance for fractional pixels. For a taller footer, require its bottom edge inside that viewport. Recheck when scrolling or when the viewport, header, or footer size changes before release. Unlike a fixed intersection ratio, this cannot wait forever on an oversized footer. Latch release once per mounted game, with no replay on scroll or shared-shell navigation; reloading starts a fresh game. The buttons remain operable before release.
- **Matter.js owns motion; React owns the buttons and bite state.** Reserve a compact staggered launch stack with two columns, but size the physics arena to the yellow panel. Put the game underneath the protected sitemap, contact, and sound controls. Empty space in the arena must not intercept clicks. Map the responsive panel to physics units based on piece size, rebuild the boundary on resize, and keep bodies inside the new bounds without resetting the game. Leave room below the stack for a visible drop. Use rounded box colliders and a stronger sweep impulse with enough damping to let the pile settle. Map body translation and rotation to the corresponding button without React state updates per frame. A CSS-only drop would be simpler, but would not make supported pieces fall naturally when a lower piece disappears.
- **Nudge from mouse travel, not hover.** Convert pointer travel over the stage to physics coordinates and apply a bounded linear and angular kick to a logo on contact. Wake the hit body and let collisions carry motion to its neighbors. Do not keep applying force while the mouse is parked; ignore touch and pressed-pointer movement so ordinary bites remain button activations. Before release and under reduced motion there is no body to nudge.
- **Shuffle a fixed color mix.** Assign two cyan, two magenta, and one original ink treatment once per game. Tint the light wrapper panel using the design tokens, retaining the dark lettering and original upper mark. Keep the color tied to the piece ID across the four existing assets.
- **Use native browser audio.** Lazily synthesize and cache a short crunch with Web Audio, starting only on a registered bite. The mute button controls audio independently of motion; lack of browser audio must not affect the bite. Howler is unnecessary for a single effect.
- **Run physics only when it can be seen.** Do not initialize physics with reduced motion enabled; keep the same stage and bite interaction in a static stack. Stop motion and restore static positions if the preference changes to reduced while playing, preserving bite counts. Pause animation when offscreen or settled; if a body is removed, wake the remaining bodies and resume while visible. Reconcile stage geometry on resize without replaying the initial drop. Dispose of observers, listeners, and animation work on unmount.

## Risks / Trade-offs

- **The taller stack can crowd a short viewport** → Size the stage responsively, keep it outside the contact and sitemap columns, and use the bottom-edge trigger when necessary.
- **Rotated logos can obscure each other or clip focus outlines** → Leave visual clearance around the physics bounds, limit the nudge strength, and verify every surviving piece can be reached by pointer and keyboard after settling. The simple colliders deliberately ignore individual bite contours.
- **Changing position or removing a focused control can be disorienting** → Keep the interaction independent of motion, preserve stable button identities until removal, and explicitly hand off focus without page jumps.

## Migration Plan

No data migration is required. Deploy the game as part of the shared footer. Roll back by restoring the single footer logo and removing the game component and its dependency; the existing shared logo and navigation remain intact.
