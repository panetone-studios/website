# Design

## Context

See `proposal.md` for motivation and scope. This is a retrospective design record: implementation preceded these artifacts and already exists in the working tree. This workflow creates planning documents only, not a second implementation or an implicit spec sync.

The site uses one shared React header on `/` and `/design`, native links with route/hash focus management in `SiteShell`, editable project identity/destinations in `src/content.js`, and English/Brazilian Portuguese resources. The written guide is rendered on `/design`. At proposal creation, main specs still required a fixed 50px logo, short locale codes, widest-translation reservations, and future-only ATHID/Zumbizim/manifesto anchors; these deltas replace those contracts during the approved sync/archive workflow.

A design record is warranted because the enhancement crosses navigation, shared layout measurement, localization, responsive disclosures, decorative motion, and browser verification. No new dependency is needed.

## Goals / Non-Goals

**Goals:**
- Keep scroll-state detection independent from changing document layout, so the exact zero/nonzero boundary is stable.
- Reuse one navigation instance and one project data source across desktop/mobile presentation and footer destinations.
- Preserve real-link navigation, current-route Contact behavior, role-based fonts, and localized accessible controls.
- Separate decorative animation lifecycle from header dimensions and text layout.
- Record the final decisions and remaining specification conflicts accurately rather than treating early experiments as the approved contract.

**Non-Goals:**
- Rewrite routing, adopt a new menu package, duplicate navigation trees, or turn navigation into a value-selection control.
- Introduce final editorial content, a global palette migration, new game behavior, a pause-effects control, or an exact clone of an inaccessible reference site.
- Edit unrelated typography work, synchronize main specs, archive changes, or commit code during proposal creation.

## Decisions

### 1. Binary scroll state, CSS-driven resizing, and two distinct header measurements

`Header` selects its state from `window.scrollY > 0`, initializes from the current position, and uses a passive scroll listener. CSS transitions logo block size, row block padding, surface color, and text color with the existing short header duration. Reduced-motion media rules omit those transitions. Decorative rules retain yellow/magenta/ink order and now finish sequentially rather than overlapping their reveals.

Reuse the page container's width and gutters rather than the old row-specific horizontal padding. Current token defaults at normal root sizing are:

| Measurement | Expanded | Compact |
| --- | --- | --- |
| Logo height | 8rem / 128px | 3.125rem / 50px |
| Desktop vertical padding | 3rem per side | 1.5rem per side |
| Narrow-screen vertical padding | 1.5rem per side | 0.75rem per side |
| Decorative stripe height | 0.3125rem each | 0.3125rem each |

Keep `--header-space` as the stable expanded document reservation used by `#main`. Separately update `--header-height` from the observed row plus rule heights for scroll padding. Exclude the absolutely positioned mobile panel from that measurement. `ResizeObserver` follows shrinking and font/layout changes without changing the document reservation.

**Rejected alternative:** feeding the compact measured height back into the main content margin can alter the scroll position and cause oscillation around zero. A transform-only logo scale would also leave the header's actual row height unchanged.

### 2. One reusable navigation tree and a non-modal mobile disclosure

`Header` composes `SectionLinks`, a plain Inter Contact link, and `LanguageSelector` once inside `MobileMenu`. CSS presents the same tree inline from 75rem and as a vertically scrollable, paper-surface dropdown below the header at narrower widths. The 75rem breakpoint fits the current navigation; it is not a device detector. Preserve shared gaps and reserve no invisible translation widths.

`MobileMenu` owns its open state, localized toggle name, `aria-expanded`/`aria-controls`, Lucide Menu/X icons, and 44px default touch target. Close on navigation, Escape, or entering the desktop layout. Escape returns focus to the toggle after nested disclosures have had the opportunity to handle it. Hidden controls are removed from normal focus navigation. The panel is not a modal dialog: no body scroll lock or focus trap is needed.

**Rejected alternatives:** duplicated mobile/desktop component trees create redundant control state and accessibility locators; a modal drawer adds unnecessary focus and scroll-lock complexity. The Heron reference returned HTTP 403 during implementation, so the approved fallback is this simple dropdown, not a verified reproduction of that site's interaction.

### 3. Projects is a disclosure containing links, not a select input

`ProjectsMenu` uses the existing `projects` array for HexaBit, ATHID, and Zumbizim. A button covering both label and chevron toggles ordinary links. Arrow keys move among links, Escape closes and restores trigger focus, and outside pointer/focus exit dismiss the list. Link activation closes it and leaves navigation/focus to `SiteShell`. Its paper popup and chevron follow the language selector's visual vocabulary without using selection semantics.

**Rejected alternative:** treating a project destination as a selected value obscures link semantics and makes repeated navigation to the same project less natural. Copying a second project list would drift from the footer.

### 4. Real placeholder targets and content-sized localized labels

`LandingPage` renders minimal ATHID and Zumbizim project sections after HexaBit using shared ink surfaces, split layout, labels, and localized upcoming-project copy. About remains available, followed by a matching manifesto placeholder section. Every published target is focusable and has a heading; no fake media or definitive manifesto wording is introduced.

Header labels render only the active translation; `LanguageSelector` displays the active full name with Languages/ChevronDown icons. Remove alternate-language reservation spans, obsolete grid-overlap styles, and old Contact icon padding. Inline links size to content, and the language trigger no longer stretches across the mobile action column. Keep localized accessible names separate from visible text without affecting width. Shared grid tracks, labels, and lead wrapping handle long translated text at 200% sizing.

**Trade-off:** changing languages now changes control widths and can move neighbors. This is intentional and replaces the previous layout-stability strategy that made short labels and their underlines visibly oversized.

### 5. Deep cyan is scoped to the scrolled header

Use the header-local `--header-background-scrolled: #08779d`, not a replacement for root `--cyan`. Paper `#fff9eb` on this surface has approximately 4.84:1 contrast. Scrolled hover and keyboard focus keep paper text and reveal a paper underline. The mobile panel and dropdowns retain their own paper/ink styling; the mobile hamburger inherits paper on the compact surface.

**Rejected alternatives:** the initial bright cyan with paper text produced 3.09:1 contrast, and yellow text on the chosen deep cyan produces only 3.62:1. The user preferred a colored background over ink/paper surfaces. The unscrolled cyan hover style remains unchanged; this decision is not a claim of site-wide AA conformance.

### 6. Contact uses three real twinkles with a bounded lifecycle

`ContactSparkles` decorates the content-sized Contact text span with three filled Lucide Sparkle shapes. Each outer star scales from zero to its peak and back over 700ms; its SVG rotates over 1000ms. Starts are staggered by 230ms, and positions/scales change between twinkles. The decoration uses fixed magenta rather than animating text color. The Hyperplexed reference informed the growing/rotating/repositioning effect, not its gradient text treatment.

An intersection observer waits until Contact is visible; a media-query listener respects preference changes. A deadline ref and cleaned-up timeout bound the current top-of-page visit to five seconds from first visibility. Scrolling disables motion and resets eligibility for the next return to zero. Hiding the mobile panel stops rendering motion but does not extend the deadline when reopened. Reduced motion shows static stars instead.

Absolute positioning and `pointer-events: none` keep the shapes out of interaction and layout. Decorative markup is hidden from assistive technology. Clip scrollable overflow while permitting the stars' visual overflow with an overflow clip margin, so stars at the text edge do not inflate link/page widths.

**Rejected alternatives:** the first pulsing icon did not resemble the reference; an indefinite automatic loop would require a pause/stop mechanism. The user explicitly chose a five-second burst with restart on return rather than a pause control or rainbow text.

## Risks / Trade-offs

- **Overlapping active delta (resolved 2026-12-14):** the approved reconciliation rebased `adopt-studio-typography/specs/studio-landing/spec.md` onto this change's complete `Site navigation` block, preserving plain Inter Contact semantics. Its proposal/design/task notes explain the baseline update; unrelated typography work and its incomplete verification tasks remain untouched. Verify block equality before syncing and keep the active typography delta aligned with the synchronized main spec.
- **Remaining contrast debt:** unchanged cyan-on-paper hover text is approximately 3.09:1, despite the existing broad CMYK AA requirement → document the limitation and handle any global/light-surface contrast adjustment as an explicit follow-up. This enhancement verifies AA for the scrolled deep-cyan states, not every existing site color pairing.
- **Scroll/anchor timing:** changing row height while scrolling could obscure destinations or feed back into scroll state → keep expanded document space stable and test one-pixel scrolling, direct hashes, both routes, repeated targets, and reduced motion.
- **Localized growth and zoom:** full Portuguese names and expanded menus can exceed narrow layouts → content-sized controls, vertical panel flow, available-height scrolling, shared wrapping, and 320px/200% text checks.
- **Random decoration:** stars can overlap letters or create overflow at extreme positions → limit density/size/opacity, keep text color stable, isolate overflow, and assert that animation and extreme star positions do not move or resize Contact.
- **Retrospective evidence:** prior checks prove a particular working-tree state, not a future commit → retain their results as historical evidence and rerun relevant checks after any authorized follow-up edit.

## Migration Plan

1. Review these artifacts against the already delivered working tree; no new application rollout or data migration is required to create the proposal.
2. The user authorized reconciliation, spec synchronization, and archival on 2026-12-14. Reconcile the overlapping typography navigation delta and verify equal navigation blocks before syncing; keep the recorded light-surface contrast limitation as an explicit follow-up rather than expanding this archival operation into application work.
3. Synchronize these approved deltas into `studio-landing` and `site-localization`, then validate the main specs and archive through the separate OpenSpec workflow.
4. If future deployment rollback is necessary, reverse only the scoped navbar enhancement in a focused change, restore coherent navigation/locale contracts, and rerun build and browser checks. Do not reset the mixed working tree or discard unrelated typography/footer work.

Historical verification before this proposal: CSS lint and production build passed, 10 unit tests passed, and the final full browser run passed 109 checks. Desktop and mobile deep-cyan renders were inspected. Earlier failures during implementation exposed stale pre-menu tests, long Portuguese placeholder overflow at doubled text size, and decorative-star overflow; these were corrected without weakening the final layout assertions. Existing dependency-directive/bundle-size build warnings were not introduced as part of this documentation workflow.
