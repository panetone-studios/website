# Design

## Context

`src/main.jsx` loads `src/theme.css` once for both routes. `/design` uses the same `Button`, `SectionLabel`, and `StudioMark` as the production site. Header JavaScript measures and sets `--header-height`; the shared CSS uses it for the fixed header offset and anchor scrolling. See `proposal.md` for motivation and the existing `studio-landing` and `design-system-reference` specs for behavior that must remain unchanged.

## Goals / Non-Goals

**Goals:** Give each rule an obvious home, keep the CSS import order explicit, and preserve the existing styles on both routes.

**Non-Goals:** No Sass, CSS-in-JS, CSS Modules, cascade layers, route-based CSS loading, selector cleanup, or token redesign.

## Decisions

### Keep one entry point and organize by ownership

Keep the import in `src/main.jsx` untouched. Make `src/theme.css` an ordered list of plain CSS `@import`s, so Vite continues to process styles from one entry point rather than relying on the React import graph for cascade order. Prefer styles next to the JSX they serve over a parallel directory of component files. Keep a single shared foundation file rather than creating separate files for tokens, resets, and utilities at this size.

| Import order | Stylesheet | Owns |
| --- | --- | --- |
| 1 | `src/styles/base.css` | `:root` tokens and defaults, resets, surfaces, typography, responsive layout utilities, section bands, and generic focus and visually hidden helpers |
| 2 | `src/components/ui.css` | Buttons and their states, fields, and section labels |
| 3 | `src/components/shell.css` | Navigation, fixed header and content offset, footer, copyright, logo sizing, public email wrapping, and skip link |
| 4 | `src/components/StudioMark.css` | Artwork sizing, fills, and reveal animation shared by both routes |
| 5 | `src/components/CurrentWork.css` | Status strip, ticker track, and ticker animation |
| 6 | `src/pages/landing.css` | Hero composition and its responsive layout and type overrides |
| 7 | `src/pages/design.css` | Guide copy layout and specimen and swatch presentation only |

### Preserve cascade behavior, not the original line order

Move rules without changing selectors, declarations, or media conditions. Keep responsive rules, state selectors, and keyframes in the file that owns the associated styles. Reordering unrelated rules is fine; review rules that can match the same element and set the same property. In particular, keep `.header-contact` after `.button` so the header CTA retains its margin override, and `.hero-title` after `.display` so the hero retains its font-size override. Keep base surface and focus behavior intact and reuse the existing component styles in `/design` rather than copying them into `design.css`.

## Risks / Trade-offs

- Moving rules can cause subtle cascade regressions even when selectors and values are unchanged. → Review shared class combinations and run the existing Playwright checks on a production build, including both routes, responsive layout, header scrolling, focus, button states, and reduced motion.
- Global classes remain global. → Keep the file count small and use the ownership map to locate rules; revisit scoping only if real naming collisions show up.

## Migration Plan

Move the rules and switch the entry point to imports in the same change. Update the contributor stylesheet map in `AGENTS.md`. Deploy with the normal Vite build; rollback by reverting the refactor together with its documentation.
