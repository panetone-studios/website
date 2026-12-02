# Tasks

## 1. Shared shell and logo

- [x] 1.1 Extract `Header` and `Footer` into separate files, keeping shared section-link data and shell-level route handling. Consolidate the supplied vector into one inline SVG `Logo`; verify both routes render its SVG in the header and footer and the header home link has an accessible name without a duplicate wordmark.
- [x] 1.2 Fix the content-sized header, size its logo to 50px tall, transition the background and bottom border from transparent to cyan and ink above zero scroll, and use native smooth section navigation with measured offsets and reduced-motion support. Document these states; test scroll and return, direct hashes, links from both routes, skip link, and keyboard focus.
- [x] 1.3 Build the content-sized yellow footer with a thin, straight magenta top edge, nested left-hand sitemap and contact columns, and bottom-right logo. Add a separate black `Copyright` strip below with the studio copyright notice and 8px vertical padding. Document the pattern and verify desktop alignment, narrow stacking, flush edges against the preceding section and copyright strip, and no horizontal overflow.

- [x] 1.4 Style the header Contact CTA and move the legacy `#contact` target to the footer. Remove the standalone contact section and test focus, the email link, and optional Instagram on both routes.

## 2. Hero and HexaBit spotlight

- [x] 2.0 Simplify the hero to two flex columns that stack on narrow screens; verify the heading, description, and existing SVG still render in reading order.

- [x] 2.1 Rename the game to HexaBit in the shared content and visitor-facing links while keeping `/#hex` valid. Test the studio-first sequence, updated copy and heading, link destination, and absence of placeholder media.
- [x] 2.2 Add `CurrentWork` directly above HexaBit with repeated IN PROGRESS text and a brief leftward pass, without a separate label or controls. Document the motion pattern and test ticker placement, limited playback, static reduced-motion behavior, and fit at narrow widths.

## 3. Shared action buttons

- [x] 3.1 Add the raised and pressed treatments to the shared button, retaining native activation and visible focus. Document the states and demonstrate them with the same primitive on `/design`. Test pointer and keyboard press/release, including with reduced motion, and verify the Contact CTA uses the shared visual style.

## 4. Integration verification

- [x] 4.1 Run `npm run lint:css`, `npm test`, `npm run build`, and `npm run test:browser`. Review `/` and `/design` locally at narrow and wide sizes for visual fit, contrast, and navigation and direct footer contact behavior.
