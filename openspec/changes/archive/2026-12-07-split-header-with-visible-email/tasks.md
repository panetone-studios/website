# Tasks

## 1. Split header and direct email

- [x] 1.1 Render separate fixed logo, centered navigation, and email/language panels with shared surface and radius tokens; use transparent backgrounds at the top and cyan with a small magenta offset shadow after scrolling. Preserve the measured header offset. Update browser coverage to verify appearance, separation, and centering before and after scrolling on both routes and that direct hashes clear the header.
- [x] 1.2 Replace the header Contact jump with plain text that copies `studio.email` on activation, while preserving the footer contact anchor and mailto link. Update contact, design, and preview checks to verify the full address, clipboard success and denial feedback, and independently usable footer anchors.
- [x] 1.3 At the compact breakpoint, remove section navigation from view and keyboard order without adding a menu. Keep the full email and language selector visible beside the logo; update browser checks for scroll persistence, no horizontal overflow, a longer configured address, the 320px layout in both locales, and usable footer section links. Verify dropdown positioning, stable trigger size, and keyboard order.
- [x] 1.4 Update the layout, contact, and language guidance in `docs/design-system.md`; verify `/design` shows the revised guide and uses the same shared header.

## 2. Navigation underline

- [x] 2.1 Add the left-to-right underline only to header section labels, preserving normal capitalization and the focus outline. Replace the old rules-animation test with browser checks for hover, keyboard focus, complete label coverage, unchanged link geometry, and instant rendering under reduced motion.
- [x] 2.2 Replace the old header-rule guidance in the design-system motion section and verify `/design` documents the new underline and its reduced-motion behavior.

## 3. Integrated verification

- [x] 3.1 Run `npm run lint:css`, `npm test`, `npm run build`, and `npm run test:browser`; verify both routes still provide section navigation, focus handling, and locale persistence across the responsive header layouts.
