# Tasks

## 1. Static About section

- [x] 1.1 Move the section into `src/components/AboutSection/`, export it through the component barrel, and render it immediately after the hero in `src/pages/LandingPage.jsx`; reuse the shared yellow surface, split, gutters, and section padding. Update `tests/browser/landing.spec.js` to verify order, the two-column and 320px layouts, and that the strip still leads into HexaBit without requiring placeholder media. Preserve the existing yellow-token and anchor focus/offset assertions.
- [x] 1.2 Update `studio.aboutTitle` and `studio.about` in both editorial catalogs. Update the fallback assertion in `tests/localization.test.js` and the locale switch assertions in `tests/browser/localization.spec.js` to check both blocks and confirm `/#about` keeps its current URL without replaying section navigation.

## 2. Split-text reveal and reading hold

- [x] 2.1 Add the one-shot split-text heading reveal using Motion and import its styles through `src/theme.css`. Add browser coverage for one complete accessible heading, a single reveal on entry without replay on re-entry or language switch, a readable direct-hash landing, and immediately static copy with reduced motion or no observer.
- [x] 2.2 Add a short native sticky interval below the fixed header for wide layouts where both blocks fit. Verify in Playwright that the panel holds across a small scroll delta, releases before the strip, and stays in normal flow on narrow and short-wide viewports and with reduced motion. Preserve direct hash, header, and cross-route footer focus and scroll-offset coverage.
- [x] 2.3 Document the yellow split layout and bounded motion behavior in `docs/design-system.md`; verify that the rules appear in the guide at `/design` without adding a duplicate homepage section.

## 3. Integration checks

- [x] 3.1 Run `npm run lint:css`, `npm test`, `npm run build`, and `npm run test:browser`. Report unrelated failures separately rather than weakening existing assertions.
- [x] 3.2 Review the rendered section against the frontend-design and Web Interface Guidelines. Check desktop and mobile in both locales and at 200% zoom or text sizing for natural wraps, static fallback, no overflow, visible focus below the header, and an uninterrupted transition to HexaBit; capture screenshots if supported.

## Verification notes

- CSS lint, 10 unit tests, the production build, and all 124 browser tests passed on the full rerun after review. The review added regression coverage for a heading occluded by the fixed header. After extracting the helpers, the build, CSS lint, and all 10 About browser tests passed again.
- Chromium screenshots and geometry checks covered English and Brazilian Portuguese at 320px and 1440px with standard and 200% text size. The section keeps its readable content and focus outline without horizontal overflow. The unusually tall Portuguese desktop header at 200% text size was reproduced on the unchanged baseline and is outside this change.
