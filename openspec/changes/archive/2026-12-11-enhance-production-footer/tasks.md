# Tasks

## 1. Consolidate footer ownership

- [x] 1.1 Move FooterLogoGame (including its hook, constants, and helpers) and Copyright beneath `src/components/Footer/`, preserving component folders and named indexes; update asset, shared-component, helper-test, barrel, and CSS imports, and verify `npm test` and `npm run build` resolve all moved files without changing game behavior.
- [x] 1.2 Make Footer own the game-first, information-second, copyright-last composition and remove the separate Copyright rendering from SiteShell; update the affected route/layout checks to verify exactly one shared footer and one copyright on `/` and `/design`, and document the new composition order in `docs/design-system.md`.

## 2. Scope and enlarge the game section

- [x] 2.1 Add localized “Take a bite!” with a cyan accent and “It’s free” subtitle; use the shared 75%-ink secondary text token on paper and token-based 4rem/2rem desktop type with responsive heading/padding; verify both locales and secondary-text contrast in unit/browser checks and document the pattern.
- [x] 2.2 Give the game an isolated responsive play area with reserved introduction/control space, a larger five-piece launcher, and drop room; apply the approved 25% follow-up increase through `--footer-logo-size` with its 25vw cap; verify 320px, phone, landscape, desktop, 200% text zoom, control reachability, containment, and unchanged empty-game height in browser tests, then run CSS lint.
- [x] 2.3 Replace footer-wide arena measurement, release eligibility, observation, and pointer listeners with game-local bounds; rename/update the release helper and `tests/footer-arena.test.js` to verify full-section visibility, oversized-section bottom visibility, fixed-header offsets, and fractional edge tolerance through `npm test`.
- [x] 2.4 Update game checks for section-based release, contained drops/sweeps, resizing/rotation, and preserved bite/focus/sound behavior; replace wrapper tinting with full-artwork cyan/magenta/yellow masks and verify shuffled assignments persist across bite stages without changing the header logo; run motion/reduced-motion coverage and update the guide.

## 3. Build responsive information and separator components

- [x] 3.1 Add FooterContent and FooterSeparator folders/indexes with exactly three cyan/magenta/yellow div stripes, token-based 5px height, no block padding, and shared gutters (5rem on laptops); verify semantics, height, and alignment, demonstrate the production separator on `/design`, update the guide, and run CSS lint.
- [x] 3.2 Render Site, Projects, and email-only Contact in reading order with token-based magenta headings/email, Inter links, required spacing, desktop left/right alignment, and mobile stacking; verify HexaBit/ATHID/Zumbizim order, reserved future links, absence of phone/social content, responsive positions, and no overflow in browser checks; document future targets in the guide/README.
- [x] 3.3 Provide Back to the top on the current route, About us, Our Manifesto, and Design System with its arrow; preserve header Contact targeting and selectable mailto text; add cyan hover/focus underline reveals with reduced-motion support; verify existing target focus/header offsets, current-route top scrolling, future hrefs, keyboard focus, and link styling, and update navigation documentation.

## 4. Add resilient email copying

- [x] 4.1 Add a separate unraised icon copy button after the email with a Lucide icon, localized accessible name, asynchronous success/failure handling, and polite visible live feedback; verify it never triggers mailto or copies on load, retains focus/manual selection, and invalidates pending callbacks on unmount/address change.
- [x] 4.2 Add browser tests for exact-address clipboard success, denied writes, absent Clipboard API, keyboard activation, and localized success/manual-copy messages; verify the contact suite and locale resource checks pass with clean test isolation, document manual-copy fallback in the guide, and run `npm run lint:css` for button/feedback styling.

## 5. Complete the separated closing row

- [x] 5.1 Use a paper copyright row with 25%-ink top border, secondary 0.875rem Inter text, and 1.5rem/2rem block padding; retain exact copyright and add the localized “Made with ❤️ by Er9” full credit link using editable identity/URL data; verify desktop flex alignment, phone stacking, GitHub href, focus, sizes, padding, and no overflow, then run CSS lint and update the guide.
- [x] 5.2 Update copyright-only expectations and localization tests to cover the heart emoji, unchanged copyright in both locales, and in-place footer language switching without resetting bites/colors/sound; verify the targeted browser and unit checks and update the guide's closing-row spacing description.

## 6. Integration verification

- [x] 6.1 Run fresh unit, CSS lint, production build, and full browser checks for the final enlarged design; record exact outcomes and any nondeterministic failures without weakening assertions or changing unrelated work.
- [x] 6.2 Review final rendered footer composition on both routes at mobile/desktop widths, plus browser coverage for both locales, landscape rotation, zoom, reduced motion, keyboard controls, and post-bite states; record remaining limitations honestly.
- [x] 6.3 Validate the reconciled delta and synced main specs, review the scoped diff, and confirm the guide/README/design specimens describe the delivered footer without the old phone/social or yellow/black contract.

## Verification results

- `npm test`: 10 passed. `npm run lint:css`: passed. `git diff --check`: passed.
- `npm run build`: passed; existing third-party module-directive and bundle-size warnings remain. Rebuilt after aligning the `/design` separator specimen and localized supporting text with paper.
- `npm run test:browser -- --workers=4`: 95 passed for the enlarged footer. After the final paper-specimen/copy adjustment, the design/localization suites passed all 20 checks against the rebuilt preview.
- `openspec validate enhance-production-footer --strict`: passed. `openspec validate --specs --strict`: all 3 main specs passed. A read-only comparison confirms all five modified and three added requirement blocks match the main spec, and the removed Instagram requirement is absent.
- Captured both routes in both locales at 320px and 1440px with reduced motion; inspected representative English/Portuguese mobile and desktop captures for hierarchy, artwork scale, stripes, email wrapping, closing-row alignment, and no overflow. Images are `/tmp/opencode/footer-final-*.png`, outside the repository. The fixed header was hidden only for isolated component captures; production header/focus/scroll behavior remains covered by browser tests.
- Browser coverage also passes landscape rotation, 200% text sizing, clipboard success/failure, keyboard focus/play, reduced motion, resize containment, and post-bite empty-height checks.
- Historical warning: after the 25% enlargement, an earlier focused run passed 33 checks and failed the supported-piece settling check; that check passed on isolated rerun and in the fresh full run. No physics assertions were weakened to hide this nondeterminism.
- Known limitation: manifesto, ATHID, and Zumbizim links reserve future anchors; their content sections remain outside this change.

## Workflow follow-up

- Sync the approved delta into the main specs and archive the footer change after final verification.
- Commit only footer-related repository changes with a Conventional Commit and push `master` to `uorigin/master` as approved. Leave the separate typography change and external skill/config files untouched.
