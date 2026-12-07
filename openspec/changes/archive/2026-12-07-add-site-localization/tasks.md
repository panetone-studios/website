# Tasks

## 1. Localization foundation

- [x] 1.1 Add `i18next` and `react-i18next`, initialize one app instance with bundled `en-US` and `pt-BR` UI and editorial namespaces, and verify with `npm run build` and a unit test for English fallback on missing or empty copy.
- [x] 1.2 Resolve and store explicit supported locale choices without requiring browser storage to be available; unit-test absent, invalid, supported, and throwing storage cases.

## 2. Header control

- [x] 2.1 Replace the native dropdown with the standalone Radix Select primitive. Keep the abbreviation, localized accessible name and full selected language, named options, Lucide down chevron, and non-color-only selection indicator. Keep it immediately after Contact with no underline. Verify both locales at 320px and desktop widths, including popup bounds, visible focus, pointer target size, and preserved header measurement; run `npm run lint:css`.
- [x] 2.2 Verify localized metadata updates independently of navigation. Add headless browser coverage for keyboard open, highlighted-but-uncommitted selection, Escape cancellation with focus return, keyboard and touch commits, persistence, and switching on an anchored route without replaying focus/scroll. Verify exposed roles, localized accessible names, and selected option in both locales with headless assertions.
- [x] 2.3 Document the language selector's placement, visual treatment, and accessibility in `docs/design-system.md`; verify the updated guidance renders on `/design`.

## 3. Localized copy

- [x] 3.1 Move the homepage's editorial copy out of `src/content.js` into per-locale resources and localize landing labels without changing brand names, media, or anchors. Verify both languages with a homepage browser check, and document how to edit UI versus editorial files in `README.md`.
- [x] 3.2 Localize the shared navigation, skip link, footer, and footer game labels and pluralized bite counts without changing contact destinations or game state. Add coverage for both plural forms and verify in a browser that the game keeps its progress across language switches and contact links still work.
- [x] 3.3 Localize the current-work ticker visually and for assistive technology while preserving its loop and reduced-motion behavior; exercise the translated phrase in both motion modes and check that it fits the repeated cells at narrow widths. Run `npm run lint:css` if ticker styles change.
- [x] 3.4 Localize `/design` page chrome and live examples, then mark the retained Markdown guide as English with a localized notice. Add a browser check for direct loading of `/design` with Portuguese selected and a unit check that both locale catalogs cover the expected keys and plural forms.

## 4. Integration checks

- [x] 4.1 Run `npm run lint:css`, `npm test`, `npm run build`, and `npm run test:browser`; verify the static preview serves both existing routes and section links in both languages, with no errors or missing translation keys.
