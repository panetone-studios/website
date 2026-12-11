# Design

## Context

See `proposal.md` for motivation and `specs/studio-landing/spec.md` for the behavior contract.

The current `Footer` renders sitemap/contact details beside `FooterLogoGame`; `SiteShell` renders `Copyright` separately. The game stage is absolutely positioned against the footer, and `useFooterLogoGame` finds the enclosing footer for release eligibility and pointer events. `getArenaLayout` already converts measured launch geometry into a scaled physics world, so larger artwork does not require replacing Matter.js or rewriting the bite system.

`docs/design-system.md` and the main footer specs currently prescribe the old order and footer-wide motion. These are intentional replacements, not incidental refactors. Existing localization already covers shared UI and requires locale changes to preserve game state. Existing design-reference requirements already cover keeping the guide and specimens current; neither capability needs a new delta for those unchanged obligations.

The final visual contract comes from the user's supplied laptop screenshot and section-by-section CSS requirements, superseding the earlier reference-site direction. It uses paper throughout, three colored stripes, magenta information headings/email, and a secondary-text closing row. The follow-up increases panetone sizes by 25% while retaining responsive limits.

## Goals / Non-Goals

**Goals:**
- Give one footer component ownership of the game, information, and closing row in matching DOM and visual order.
- Isolate simulation geometry and lifecycle from the longer information area.
- Reuse existing container, spacing, surface, type, focus, and action-button conventions.
- Keep new editable contact/project data independent of presentation and localized copy in locale resources.
- Preserve unrelated active About and typography edits in the working tree.

**Non-Goals:**
- No new routing, game mechanics, clipboard dependency, generic physics framework, or header animation refactor.
- No new manifesto, ATHID, or Zumbizim sections; only their explicitly requested future anchors are reserved. No phone or Instagram presentation.
- No change to the existing copyright year, fourth-bite removal, focus handoff, or sound policy. The shuffle now assigns cyan, magenta, and yellow instead of ink.

## Decisions

### 1. Footer owns its component subtree

Keep the existing `Footer` casing to match the repository convention; interpret the requested `/footer` grouping as `src/components/Footer/` rather than introducing a parallel lower-case directory.

```text
src/components/Footer/
  Footer.jsx
  Footer.css
  index.js
  FooterLogoGame/
    FooterLogoGame.jsx
    FooterLogoGame.css
    index.js
    useFooterLogoGame.js
    constants/
    helpers/
  FooterContent/
    FooterContent.jsx
    FooterContent.css
    index.js
  FooterSeparator/
    FooterSeparator.jsx
    FooterSeparator.css
    index.js
  Copyright/
    Copyright.jsx
    Copyright.css
    index.js
```

`SiteShell` renders `Footer` once, with no separate copyright sibling. Each nested component retains a named export from its own `index.js`. Internal imports go directly to component indexes, never through the shared barrel. Update `src/components/index.js`, `src/theme.css`, moved asset/shared-button imports, and test helper imports together. Keep the game section introduction inside the named game region to preserve a coherent accessible unit.

Alternative: leave sibling components where they are and only rearrange JSX. Rejected because ownership would remain split and it would not satisfy the requested grouping.

### 2. Use a dedicated responsive play section

The game section establishes its own positioning and isolation context. Its full-width bounds, not the outer footer, define the stage and collision arena. Reserve an introduction band above the playable space so pieces cannot obscure the heading, subtitle, or sound control. Place the sound control at the bottom-right of the game section, with a protected area sufficient for its focus outline and pointer target.

Use shared tokens to establish content-sized height; do not impose a fixed viewport-height footer. Include launch-stack height and clear drop room and retain it when pieces disappear. The final `--footer-logo-size` is `min(clamp(5rem, 15vw, 15rem), 25vw)`, a 25% increase over the initial redesign's 4rem/12vw/12rem scale. The viewport cap prevents clipping at narrow widths and 200% text zoom. The five-piece two-column stack and scaled Matter.js geometry follow this token without separate transforms.

The game uses paper, 4rem start padding (2rem on narrow screens), a 4rem heading (3rem on narrow screens), and a 2rem subtitle. Translate the accented heading through `Trans` so the cyan span remains correct in both locales. Shared gutters become 5rem at laptop/desktop widths. Recolor all dark SVG details using a luminance mask and CSS color tokens, leaving light cutouts transparent to paper; retain original asset references for bite stages. Wrapper-only multiply overlays would not satisfy the reference.

Change measurement, release eligibility, resize observation, and pointer listeners to use the local game/play bounds. Rename the footer-specific release helper to reflect its new section scope and update its unit tests/imports. Preserve the current rule of full visibility when the section fits and bottom visibility when it is oversized, accounting for the fixed header. Do not wait for the whole footer or copyright to appear. Preserve pausing offscreen/in hidden tabs, cleanup, one-time release, reduced-motion playability, and state across remeasurement and locale changes.

Alternative: keep footer-wide bounds but move the starting stack up. Rejected because pieces could travel into the information section and the drop could occur after the game has scrolled out of view.

### 3. Three-column information layout with natural reading order

Render Site, Projects, and Contact in DOM order. At widths of at least 64rem, use content-sized first/second tracks and a flexible last track, right-aligning the Contact group and its email. At constrained widths, stack the columns instead of preserving a crowded desktop composition. Information uses 1.5rem/3rem block padding and a 2rem inline inset within the page container on wide screens; omit the extra inline inset on narrow screens.

Use 1.5rem magenta Bricolage headings and 1rem ink Inter links, with a 1rem heading-to-list gap and 0.5rem item gap. Site links are Back to the top, About us, Our Manifesto, and Design System, including a decorative Lucide linking arrow. Resolve Back to the top against the current pathname, not a relative empty route. Existing section navigation retains fixed-header offsets, focus, and reduced-motion behavior. The header's current-route `#contact` continues to target the named contact region. Use cyan text and a pseudo-element underline scaled from the left on hover/focus, disabling transitions with reduced motion.

Store ordered HexaBit, ATHID, and Zumbizim links plus developer identity/destination in `src/content.js`. HexaBit retains `/#hex`; `/#athid`, `/#zumbizim`, and the Site link `/#manifesto` reserve the user's requested future sections. Document their missing targets rather than adding content outside scope. Contact displays only the 2rem magenta email and a separate copy action. Legacy phone/Instagram data does not cause visible footer content.

Alternative: duplicate the header's section links in Site and repeat HexaBit in Projects. Rejected in favor of a focused sitemap and a dedicated project list without redundant links.

### 4. Inset static stripes and shared secondary text

`FooterSeparator` renders exactly three decorative divs in cyan, magenta, and yellow order, each using the 0.3125rem stripe-height token, without block padding. Place them inside the page container, static and hidden from assistive technology. Do not alter the header's separate rule pattern to force identical markup.

Use shared `--text-secondary` (ink at 75% opacity) and `--border-secondary` (ink at 25% opacity) rather than fading entire containers. The guide and production separator specimen on `/design` demonstrate the delivered paper-footer pattern. All new nonzero dimensions and colors are CSS tokens; structural zeroes, ratios, and state transforms remain local.

Alternative: copy the header's reveal animation and full-bleed rules. Rejected because the request is for an inset divider, not a second animated header.

### 5. Clipboard is a separate resilient action

Keep the email anchor and copy button as siblings so email activation still opens the mail client. Use a footer-local unraised icon button and Lucide Copy icon, with a localized accessible name, visible focus, and at least a 24px target. Invoke `navigator.clipboard.writeText` only from explicit activation. Handle an absent API and rejected writes explicitly. Announce success only after fulfillment and give localized manual-copy instructions on failure through a nearby polite live status region. Keep focus on the button and allow the selectable address to wrap.

A footer-local EmailCopy component owns asynchronous feedback. Invalidate pending request callbacks on address change or unmount so an old request cannot announce success for a new address. No clipboard polyfill, deprecated copy command, or new dependency is required.

### 6. Paper closing row with a translucent divider

Use paper rather than the previous black strip. Apply a 1px top border with ink at 25% opacity, 1.5rem start/2rem end block padding, shared gutters, and secondary Inter text at 0.875rem. A flex row uses space-between and center alignment, stacking on narrow screens. Keep exact copyright text and make the entire “Made with ❤️ by Er9” credit a link to the existing GitHub URL. Localize its wording for Portuguese without changing Er9 or the URL.

Alternative: integrate the closing text into the three-column information grid. Rejected because it would not provide the requested independent closing space.

## Risks / Trade-offs

- [Large pieces plus tall launch stack can exceed phone space] → Derive limits from measured launch/play dimensions, preserve rotation clearance, and test 320px, landscape, zoom, and resize before accepting sizing.
- [Moving bounds changes physics and release assumptions] → Update arena tests and browser assertions to use the game section; retain independent bite, shuffle, sound, focus, and reduced-motion coverage.
- [Current tests contain older hard-coded palette values] → Compare failures with current tokens and record pre-existing failures; do not weaken assertions or silently attribute unrelated regressions to this change.
- [Clipboard writes need browser support and a secure context] → Explicit failure feedback and selectable mailto text keep contact usable without clipboard access.
- [Future anchors are not implemented sections] → Document the limitation in the guide/README and specs; do not claim those links already scroll to content.
- [Larger pieces alter physics timing and collisions] → Preserve meaningful settling, containment, and bite assertions; report nondeterministic failures and reruns rather than weakening behavior checks.
- [Source moves touch shared exports, locales, and styles with active user work] → Make narrow edits and preserve all unrelated changes; do not reset or replace shared files wholesale.

## Migration Plan

Implement as a coordinated source move and footer composition update, then update data/locales, scoped game geometry, styles, guide/specimens, and tests. No data migration, new environment variable, or backend deployment is needed. Verify both `/` and `/design` in English and Portuguese, including in-place language switching during an active game. Run unit tests, CSS lint, production build, and relevant browser suites, followed by the full browser suite. Record any unrelated baseline failures rather than weakening checks.

If rollback is needed, revert only the focused implementation change, including moved import paths and layout-dependent tests; never discard unrelated working-tree work. Keep these proposal artifacts intact for revision unless the user explicitly requests otherwise.
