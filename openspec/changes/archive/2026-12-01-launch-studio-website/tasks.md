# Tasks

## 1. Design guidance and foundation

- [x] 1.1 Before drafting code instructions or writing application code, create `docs/design-system.md` and root `AGENTS.md`; verify the root instruction directs agents to the offline rules, then read the rules before continuing.
- [x] 1.2 Scaffold the React, Vite, and React Router app with `/` and `/design`; verify both routes render locally and the production build succeeds.
- [x] 1.3 Define shared CMYK, typography, spacing, and focus tokens against the canonical design rules; verify text color pairs meet WCAG AA contrast and focus indicators are distinct.

## 2. Studio landing

- [x] 2.1 Create the structured studio and game content module and build the hero, Hex spotlight, and About sections; verify the hero introduces the studio's artistic purpose, Hex is next in the scroll order, and omitting media leaves a readable spotlight with no broken embeds.
- [x] 2.2 Add the Contact section after About, using one configured studio address for the form draft and a separate visible, selectable email link. Test that the draft URL preserves punctuation and multiline text, verify it opens in a configured email handler without sending or storing anything on the site, and check that the address is copyable without an email handler.
- [x] 2.3 Build the shared header and sitemap footer; add browser checks for keyboard navigation, visible focus, and Hex, About, and Contact links from both routes.
- [x] 2.4 Add decorative SVG motion to the landing page; check that it animates when allowed and is static under reduced motion, with content and links available in both modes.

## 3. Design system reference

- [x] 3.1 Render the canonical design rules and live examples at `/design`; verify examples import actual shared components and consume the same tokens as the landing page.
- [x] 3.2 Document the static host fallback and verify the production preview loads `/design` directly and on refresh and serves it via the sitemap link.

## 4. Release preview

- [x] 4.1 Run the production build and browser checks, then review both routes together at mobile and desktop widths with standard and reduced motion; verify there is no horizontal overflow and route and section navigation still work.
- [x] 4.2 Review the preview copy and any included media with the studio before publication; verify the preview uses only confirmed claims and approved assets, with a text-only Hex spotlight if media is unavailable. Confirm that both contact paths use the studio-approved public email address before publishing.
