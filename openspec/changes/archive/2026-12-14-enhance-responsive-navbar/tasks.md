# Tasks

This is a retrospective checklist. Checked implementation items describe work already present and verified before this proposal; creating these artifacts does not rerun implementation or authorize additional application edits. The separately approved artifact reconciliation was completed on 2026-12-14 before spec synchronization and archival.

## 1. Establish the two-state fixed header

- [x] 1.1 Select the compact state for any `scrollY > 0`, animate the logo from 128px to 50px and reduce vertical padding, retaining transparent/ink at zero scroll; verify intermediate geometry, restoration, and immediate reduced-motion states in `tests/browser/header.spec.js`, and document the contract in `docs/design-system.md`.
- [x] 1.2 Align the header with shared page gutters, keep expanded document space stable, and measure row/rule height separately for anchors; verify one-pixel scrolling without feedback, both routes, direct hashes, and unobscured section focus in header/routes/typography browser checks.
- [x] 1.3 Preserve yellow/magenta/ink decorative rules and make their left-to-right reveals finish sequentially; verify rule animation samples and instant reduced-motion presentation in `tests/browser/routes.spec.js`, and retain the sequence in the guide.

## 2. Build project and mobile disclosures

- [x] 2.1 Add `ProjectsMenu` with a label/chevron trigger and actual links sourced from `src/content.js`, retaining footer project order; verify arrow navigation, Escape focus restoration, outside dismissal, and repeated-destination navigation in the header suite, and document disclosure rather than select semantics.
- [x] 2.2 Add `MobileMenu` with Lucide Menu/X icons, localized names, a 44px target, one responsive navigation tree, and a non-modal scrollable dropdown; verify hidden/open states, navigation/Escape dismissal, nested controls, and no horizontal overflow at 320px, 768px, and 1199px in header tests, with production behavior described in the guide.
- [x] 2.3 Preserve a plain Inter Contact link to the current route's footer, keyboard outlines, and existing locale actions; verify contact, typography, localization, and route checks without introducing a focus trap, modal scroll lock, or new dependency.

## 3. Supply real section destinations

- [x] 3.1 Add focusable ATHID, Zumbizim, and manifesto placeholders using shared project-section composition and minimal English/Portuguese copy; verify headings, destinations from both header and footer on both routes, localized copy, and unchanged hero/HexaBit/About behavior in landing/routes/localization tests, and update the guide's formerly reserved-anchor description.
- [x] 3.2 Keep long translated placeholder text and labels within the narrow layout using shared zero-minimum grid tracks and wrapping; verify 320px with doubled text, vertical menu flow, selectable footer content, and lack of horizontal overflow in header/footer-production/typography tests.

## 4. Make labels fit their active translations

- [x] 4.1 Remove translation-reservation spans, grid-overlap leftovers, and obsolete sparkle padding from header links and Projects; verify active label widths match measured visible text and no reservation nodes remain in the localization suite, and document intentional locale-driven reflow.
- [x] 4.2 Display the active full language name with Languages/ChevronDown icons, natural trigger width, and preserved localized accessible naming; verify English/Portuguese widths, mobile fit, selected dot/yellow styling, Escape cancellation, unchanged persistence, and chevron-only rotation in localization tests.

## 5. Finish decoration and the scrolled palette

- [x] 5.1 Add `ContactSparkles` with three staggered growing/rotating/repositioning stars, fixed decorative color, hidden accessibility markup, and no pointer interception; verify position changes, stable text color/geometry, and extreme-position overflow isolation in header/typography tests, and describe the treatment in the guide.
- [x] 5.2 Bound each burst to five seconds from first visible Contact at zero scroll, cancel on scroll, restart on return, preserve the deadline across mobile toggles, and show static stars with reduced motion; verify timed boundary and lifecycle behavior with browser clock tests and preference changes, with no pause-effects control or endless loop.
- [x] 5.3 Scope `#08779d` to the compact header, inherit paper text/icons, and retain paper hover/focus text with a paper underline; verify the 4.5:1 minimum contrast, unchanged global `--cyan`, top-state transparency, and hover/focus styles in theme/header/routes tests, and document the approximately 4.84:1 pair in the design record and guide.

## 6. Integration evidence and specification reconciliation

- [x] 6.1 Run stylesheet lint, unit tests, production build, full browser checks, and desktop/mobile visual review for the delivered navbar; historical completion evidence is 10 unit tests and 109 browser checks passing, CSS lint/build passing, and inspected deep-cyan desktop/mobile captures. Preserve meaningful assertions and document earlier failures and remaining limitations in `design.md`.
- [x] 6.2 Validate this retrospective change with `openspec validate enhance-responsive-navbar --strict`, confirm all four planning artifact types exist with both declared capability deltas, and check whitespace without editing application code.
- [x] 6.3 Before spec sync, reconcile the overlapping `Site navigation` delta in `adopt-studio-typography` through a separately authorized planning update or explicit synchronization-order decision; verify that the eventual combined contract retains 128px/50px behavior, deep cyan, and the plain Inter Contact link, and cannot regress to stale header wording. Leave unrelated typography work untouched.

## Verification record

- Approved archive preparation (2026-12-14): all 16 tracked tasks are complete. Synchronized all eight landing delta blocks (six added, two modified) and both localization modifications; exact block comparisons confirm no remaining delta work and unchanged existing main-spec titles, purposes, and unrelated requirements. All three main specs and both active changes passed strict validation; the active typography navigation block matches the synchronized landing spec exactly.
- Approved reconciliation (2026-12-14): both changes' `Site navigation` requirement blocks match exactly; both changes pass strict validation. Typography's proposal/design/task notes record the baseline rebase, while its two unfinished verification tasks remain open. No application code changed during reconciliation.
- Proposal-workflow checks: `openspec validate enhance-responsive-navbar --strict` passed; all four artifact types and both capability deltas exist; `git diff --check` passed. The first validation caught a renamed existing scenario heading; preserving its identity while updating the behavior resolved the error.
- The final implementation run before this proposal passed `npm test` (10), `npm run lint:css`, `npm run build`, and `npm run test:browser -- --workers=4` (109). These are historical results, not tests newly executed by the proposal workflow.
- Desktop/mobile rendering was inspected at 1440px and 320px after the deep-cyan change. Existing browser coverage also exercises both routes/locales, keyboard interaction, reduced motion, menu expansion, timers, and 200% text sizing.
- Earlier failures were investigated: legacy tests needed to open the newly introduced disclosures; Portuguese placeholder text exposed narrow-screen overflow; static/decorative stars initially contributed to overflow measurements. Final assertions were preserved or updated to the newly approved behavior, not relaxed to hide defects.
- The deep-cyan scrolled pair meets AA. Existing cyan-on-paper hover text remains approximately 3.09:1; this is recorded contrast debt, not a completed site-wide accessibility fix.

## Workflow follow-up

- Review the retrospective proposal and the recorded contrast limitation; scope any light-surface/global contrast fix explicitly rather than expanding this change silently.
- The user approved reconciliation, spec synchronization, and navbar archival on 2026-12-14. Sync and archive only this completed navbar change; leave the typography change active with its original incomplete verification tasks.
- Revalidate main specs after synchronization. Do not commit or publish without explicit authorization.
