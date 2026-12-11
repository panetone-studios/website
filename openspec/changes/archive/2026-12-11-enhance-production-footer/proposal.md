# Proposal

## Why

The current footer gives its navigation and small logo launcher equal space, leaving too little room for the game and no clear hierarchy for projects, contact details, or developer attribution. A production-quality footer should lead with a generous play area, then provide readable, responsive information and an intentionally separated closing row.

## What Changes

- Make the game the first section of a paper footer, with a top-left “Take a bite!” heading, cyan “bite” accent, secondary-grey “It’s free” subtitle, and larger responsive panetones, including the approved 25% follow-up size increase with small-screen and zoom caps.
- Bound game physics, pointer interactions, sound controls, and visibility-triggered release to the game section rather than the entire footer.
- Add three inset cyan, magenta, and yellow stripes before the information section, using shared page gutters and token-based dimensions.
- Present capitalized Site, Projects, and Contact columns: group the first two on the left and position Contact on the right on wide screens; stack all three on phones.
- Give Site the Back to the top, About us, Our Manifesto, and Design System links; list HexaBit, ATHID, and Zumbizim in Projects. Reserve future manifesto/ATHID/Zumbizim anchors without adding sections outside this change.
- Style headings and email in magenta, navigation in Inter, and link hover/focus states with cyan text and a left-to-right underline reveal that respects reduced motion.
- Preserve selectable, clickable studio email and an accessible email-copy control; make the contact column email-only, removing Instagram and placeholder-phone presentation.
- Keep “© 2026 Panetone Studios” unchanged and right-align “Made with ❤️ by Er9” linked to `https://github.com/erneani` in a paper closing row with secondary text and a translucent ink top border, stacking on small screens.
- Recolor all dark logo artwork cyan, magenta, or yellow rather than tinting just its wrapper; leave the header artwork unchanged.
- Consolidate footer-owned components under `src/components/Footer/`, preserving component folders and named exports.
- Maintain English/Brazilian Portuguese localization, keyboard access, reduced motion, existing bite behavior, and responsive navigation on both public routes.

## Capabilities

### New Capabilities

None. These behaviors extend the existing shared-footer capability.

### Modified Capabilities

- `studio-landing`: Replace the old footer layout, footer-wide game bounds/release condition, and copyright-only strip; extend direct email behavior and specify the game introduction, information columns, separator, and responsive closing row.

## Impact

- Affects Footer, FooterLogoGame and its helpers, Copyright, SiteShell, component exports, and CSS import paths.
- Extends `src/content.js` and locale UI resources for project/contact data and localized interface copy; no new routes, project pages, backend services, or dependencies are planned.
- Updates shared secondary-text styling, `docs/design-system.md`, and `/design` specimens without changing header behavior or existing typography roles.
- Updates arena unit tests and browser checks for game visibility/containment, layout, navigation, clipboard feedback, localization, and attribution.
- Supersedes the current footer-order, footer-wide physics, and copyright-only requirements explicitly; unrelated active typography and About work remains outside this change.

## Out of Scope

New game mechanics, resets, new project pages or manifesto content, social/phone presentation, header redesign, and changes to the copyright wording or year. The reusable screenshot skill and global OpenCode configuration live outside this repository and are not part of this change.
