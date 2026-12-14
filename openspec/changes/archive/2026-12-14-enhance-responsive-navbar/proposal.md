# Proposal

## Why

The shared navbar needs a clearer desktop hierarchy, a compact mobile navigation pattern, and an animated transition between the page top and scrolled content. This retrospective proposal records the enhancement already implemented in the working tree, replacing outdated specification contracts with the user's final decisions rather than the superseded visual experiments.

## What Changes

- Expand the fixed header at zero scroll with a transparent background, ink text, and a 128px logo; shrink the logo to 50px and reduce header padding above zero scroll, using a header-specific deep cyan (`#08779d`) with paper text and icons.
- Keep document spacing stable during resizing, measure the current header for anchor offsets, preserve decorative yellow/magenta/ink rules, and respect reduced motion.
- Present localized Projects, About us, Our Manifesto, and Contact navigation. Add a Projects disclosure populated from the same HexaBit/ATHID/Zumbizim data as the footer, using actual section links rather than a value-select widget.
- Replace narrow-screen wrapped navigation with a non-modal dropdown panel controlled by Lucide Menu/X icons, accessible labels, and keyboard dismissal.
- Add minimal localized ATHID, Zumbizim, and manifesto sections so all published navigation targets exist, retaining the studio hero, HexaBit spotlight, and About section.
- Apply footer-style hover/focus underlines; retain paper text on the deep-cyan scrolled surface instead of inaccessible yellow hover text.
- Replace the one-shot pulsing Contact icon with three rotating, repositioning star twinkles. Limit each top-of-page burst to five seconds, cancel it on scroll, restart on return to the top, and use static stars with reduced motion.
- Display full active language names with a language icon and chevron. Remove hidden translation width reservations from every header label and the language trigger; allow natural reflow when the locale changes.

## Capabilities

### New Capabilities

None. The existing landing/navigation and localization capabilities own these behaviors.

### Modified Capabilities

- `studio-landing`: Replace the fixed-size header navigation contract; add responsive menu, project disclosure, real placeholder targets, content-sized labels, and bounded Contact decoration; update the footer's future-anchor claims.
- `site-localization`: Replace locale-code triggers and widest-translation reservations with full-name, content-sized controls while retaining accessible selection, persistence, and reduced-motion behavior.

## Impact

- Affects `src/components/Header/`, `MobileMenu/`, `ProjectsMenu/`, `ContactSparkles/`, `SectionLinks/`, `LanguageSelector/`, shared layout/style tokens, the component barrel, and `src/theme.css`.
- Adds landing-page placeholder composition and locale strings; reuses `src/content.js` project data and existing route/hash behavior. Updates the written guide rendered at `/design` and unit/browser acceptance coverage. No new routes, dependencies, backend APIs, or contact actions are required.
- Existing implementation and test results are evidence, not authorization for further code changes in this proposal workflow. Main specs remain unchanged until a separately authorized sync/archive step.
- Reconciled on 2026-12-14: `adopt-studio-typography`'s overlapping `Site navigation` delta now matches this change's final navigation block, including its plain Inter Contact semantics. Its proposal/design/task notes identify the updated baseline; unrelated typography scope and unfinished verification tasks remain intact, preventing a later sync from restoring obsolete navbar wording.
- Out of scope: final project/manifesto editorial content, footer redesign or physics changes, a global cyan replacement, a modal drawer/full-screen menu, rainbow text, continuous unbounded sparkle motion, and commits or publishing.
