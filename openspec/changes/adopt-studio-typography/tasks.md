# Tasks

## 1. Local font delivery

- [x] 1.1 Add upright WOFF2 assets for Bricolage Grotesque, Inter, and JetBrains Mono under `src/assets/fonts/`, with upstream licenses and source/version/weight/coverage notes; verify each file's metadata and English/Portuguese character coverage, including `ã`, `ç`, `é`, and `©`.
- [x] 1.2 Add `src/styles/fonts.css` with accurate face ranges and `font-display: swap`, and import it before the base styles in `src/theme.css`; verify `npm run lint:css` and `npm run build` pass and local font assets appear in the production output without third-party font links.
- [x] 1.3 Add browser coverage that explicitly loads each declared face and checks successful same-origin font responses, plus delayed/failed-request cases; verify text remains visible and language selection, section navigation, and a shared button remain usable when fonts cannot load.

## 2. Shared typography roles and component application

- [x] 2.1 Update display/body/label tokens, add `--font-small` and a reusable small-text style, assign code to mono, and replace the display weight 900 with supported 800; document font roles, precedence, fallbacks, and supported-weight guidance in `docs/design-system.md`, and verify CSS lint passes with every requested weight covered by an included face.
- [x] 2.2 Apply explicit font roles to shared buttons, small ordinary navigation links, language trigger and portaled options, copyright, and founder occupations if present; preserve unrelated About edits and verify computed families match the mapping in `design.md` on both routes in both locales.
- [x] 2.3 Extend browser tests for production headings/body text, small text, labels, code, status text, buttons, and language controls; verify small mono controls retain JetBrains Mono instead of inheriting Inter and that language switching preserves roles.
- [x] 2.4 Tune shared tracking, line height, and any necessary font-related wrapping corrections without redesigning layout; add delayed-font header/section-target and narrow-layout checks, and verify headings, navigation, footer links, and founder names do not clip or overlap in either locale.
- [x] 2.5 Keep header Contact as the existing link to `#contact`, assign Inter, and remove its `.button` class and button-only styling; update the guide's conflicting Contact instruction and the browser assertion that expects its button background, then verify link semantics, no raised/filled button treatment or press displacement, visible focus, and footer scroll/focus behavior on both routes in both locales.

## 3. Live design reference

- [x] 3.1 Add heading, body, small supporting-text, and mono specimens to `src/pages/DesignPage.jsx`, reusing shared production styles, `Button`, and `SectionLabel`; add any layout-only styling in `src/pages/design.css` and specimen copy in both UI locale files, and verify `/design` demonstrates all roles without independent font-family rules or a new pill component.
- [x] 3.2 Extend design-reference and localization checks for the specimens and written typography guidance; verify both locales render translated specimen copy, preserve the English guide convention, and use the same typography tokens as the homepage.

## 4. Integration verification

- [ ] 4.1 Run `npm run lint:css`, `npm test`, `npm run build`, and `npm run test:browser`; verify all pass against a fresh production build, including existing About, navigation, button, and localization checks, and record any unrelated pre-existing failures separately.
- [ ] 4.2 Review `/` and `/design` in both languages at desktop/mobile widths and at 200 percent browser zoom, with loaded and failed fonts; verify glyph appearance, readable fallbacks, no clipped text or page-wide overflow, visible focus, usable controls, and unobscured section targets, and record the review results.
- [x] 4.3 Inspect production font output sizes and the final diff; verify only needed faces are shipped, license/source notes are present, no runtime dependency or third-party font service was introduced, and unrelated user changes remain intact.

## Verification results

- Artifact reconciliation on 2026-12-14: the `Site navigation` delta is aligned with `enhance-responsive-navbar` so later typography synchronization preserves the final 128px/50px header, deep-cyan surface, expanded navigation targets, and plain Inter Contact link. This is a documentation-only baseline update; tasks 4.1 and 4.2 remain open and no historical verification result below is replaced by a new test claim.
- `npm run lint:css`, `npm test` (8 tests), `npm run build`, and `git diff --check` pass.
- `npm run test:browser -- --workers=3`: 78/80 pass. The two outstanding assertions are outside this typography change: `tests/browser/footer-logo-game.spec.js` expects the old cyan `rgb(39, 219, 234)`, while the unchanged token is `#1f99cb`; the existing About localization test expects copy starting `Na Panetone`, while the pre-existing editorial copy starts `A Panetone Studios`. Neither the palette nor that editorial copy was changed here. Task 4.1 remains open pending reconciliation of those expectations.
- Latest focused typography/design run: 21/21 pass, including font delivery, delayed/failed fonts, both routes/locales, Contact semantics and focus, narrow layouts, section offsets after font loading, and live specimens.
- Automated layout checks pass at 320, 720, and 1440 CSS pixels. Manual visual review, including actual 200 percent browser zoom, has not been performed; task 4.2 remains open rather than treating viewport resizing as a browser-zoom check.
- FontTools verified every non-whitespace character in both UI and editorial locale files is present in each font's actual character map. Production font sizes: Bricolage Grotesque 41,248 bytes; Inter 48,368 bytes; JetBrains Mono 40,404 bytes (130,020 bytes total). No runtime dependency was added.
- Existing About composition, locale edits, content, and tests were preserved. The only About component edits in this change assign the occupation's supporting-text role while retaining its previous weight, tracking, and uppercase presentation.
- Typography-only commit verification: the staged tree was exported to an isolated directory without the uncommitted About rebuild. CSS lint, all 8 unit tests, and the production build pass. Its browser suite passes 76/77 tests, including every typography test; only the pre-existing cyan assertion fails. About-specific component edits and founder assertions remain uncommitted with the About work. Shared locale files, stylesheet imports, and localization tests are staged only for their typography-related changes. Manual 200 percent browser-zoom review remains pending.
