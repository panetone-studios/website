# Tasks

## 1. Viewport panels and navigation

- [ ] 1.1 Add a shared viewport-minimum layout and use it for the hero and footer; document the rule in the design guide and test panel height, content fit, and the unchanged hero-to-Hex sequence on desktop and narrow screens.
- [ ] 1.2 Build the yellow footer with a thin slanted magenta top edge, responsive sitemap, and studio mark; document the angled-surface pattern and verify desktop columns, narrow stacking, upright content, and no horizontal overflow.
- [ ] 1.3 Pin the header, switch from transparent to cyan on scroll, and offset content and anchor targets by the rendered header height. Document the header states and cover scroll and return, direct hashes, header and footer links from both routes, and skip-link and keyboard focus behavior in browser tests.

## 2. Shared action buttons

- [ ] 2.1 Add the raised and pressed treatments to the shared button, retaining native activation and visible focus. Document the states and demonstrate them with the same primitive on `/design`. Test pointer and keyboard press/release, including with reduced motion, and retain the Contact draft regression check.

## 3. Integration verification

- [ ] 3.1 Run `npm run lint:css`, `npm test`, `npm run build`, and `npm run test:browser`. Review `/` and `/design` locally at narrow and wide sizes for visual fit, contrast, and unchanged navigation and contact behavior.
