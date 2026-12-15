# Tasks

- [x] Render the standalone Manifesto after About, reusing the shared split layout and keeping existing hash navigation.
- [x] Add the supplied Portuguese text and a faithful English translation to the editorial catalogs; remove the placeholder strings.
- [x] Add a reversible four-passage sticky reveal, with normal flow for narrow or short screens and reduced motion.
- [x] Document the layout, motion, and fallbacks; update section order, navigation, localization, and scroll behavior coverage.
- [x] Review desktop and mobile renderings and run CSS lint, the build, unit tests, and the full browser suite.

## Verification

CSS lint, the production build, all 10 unit tests, and all 130 browser tests passed on the final run. An intermittent footer game resize assertion also failed on the unchanged baseline; the existing test was left intact.
