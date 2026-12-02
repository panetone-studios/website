# Design

## Context

`SiteShell` renders the header and footer on both routes and already scrolls to and focuses section targets. The supplied logo SVG is in `src/assets/`; `StudioMark` is separate decorative hero art. The design reference shows the `Button` primitive; the header Contact link uses its visual class. See `proposal.md` for motivation and the studio-landing delta for observable behavior.

## Goals / Non-Goals

**Goals:** Reuse shared tokens and components, preserve document order and native scrolling, and keep focus and anchor targets clear of the fixed header.

**Non-Goals:** Add a new illustration asset, a button animation library, a custom scrolling controller, or route-specific copies of the shell.

## Decisions

- **Separate shell responsibilities.** Keep routing and hash focus in `SiteShell`. Extract `Header`, `Footer`, and `Copyright` into separate files, with a shared source for section links. Use natural content sizing and shared spacing instead of viewport minimums.
- **Render one reusable inline SVG logo.** Base `Logo` on the supplied vector, not an image URL, so its paths can support future animation without adding any logo animation now. Use it in both header and footer with a 50px height in the header. Give the header home link an accessible name and avoid duplicated accessible text when the SVG sits inside it. Keep the existing decorative hero artwork separate.
- **Use native smooth navigation.** Let the header own its scroll state and publish its measured height for the shared offsets. Transition its background to the cyan token and its bottom border to ink from transparent when scroll is above zero. Use native smooth section navigation with focus management that does not interrupt scrolling; reduce both scroll and transition motion when requested. Keep the skip link operable above the header. Measuring the height handles wrapped links better than a hard-coded offset.
- **Keep the yellow footer in normal flow.** Use a straight magenta top rule and a separate copyright strip without transforms or overlap. Nest the vertical sitemap and contact columns in a flex group on the left, with a logo anchored to the right-hand group's bottom/right edge. Stack groups on narrow layouts. The header CTA moves focus to the footer’s `#contact` target on the current route. Remove the standalone form and use the public email and optional Instagram URL from content configuration. Render the copyright notice in a strip below, using the shared 8px padding token.
- **Simplify the hero.** Use the section itself as the shared container and flex row, with the studio name and introduction together and the existing placeholder SVG alongside. Stack on narrow screens; omit the category badge.
- **Keep status motion local.** Update the project name and description in `src/content.js` and use HexaBit in navigation while retaining the `hex` hash. Add a `CurrentWork` component directly above the spotlight, with repeated IN PROGRESS text in a clipped CSS track. Start one short leftward pass when the strip first enters view, with no playback controls. Keep the track static under reduced motion. Repeated copies are decorative, with one accessible status message.
- **Style the native shared button.** Use a border and lower depth edge; collapse the edge through the pressed state without changing the button's layout box. Preserve native activation and visible focus. Avoid scripted press animations or duplicate page-specific button styles. Update the Markdown guide and make the press state demonstrable on `/design` with the production primitive, without triggering an external action.

## Risks / Trade-offs

- Fixed navigation can obscure section headings or focused controls → verify direct hashes, links from either route, and keyboard navigation at narrow and wide widths.
- A looping ticker can distract → use a single pass under five seconds and keep the strip static under reduced motion.
- Press feedback can disappear for keyboard and reduced-motion users → provide an immediate state change that does not depend on animation and verify keyboard activation separately.

## Migration Plan

No data or hosting changes. The existing build and routing fallback remain sufficient; if needed, revert the UI changes and rebuild the previous static site.
