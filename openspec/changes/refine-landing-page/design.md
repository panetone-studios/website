# Design

## Context

`SiteShell` renders the header and footer on `/` and `/design` and already scrolls to and focuses section targets. The landing page uses shared containers and split layouts, `StudioMark` provides the existing SVG artwork, and the Contact form uses the same `Button` primitive as the design reference. See `proposal.md` for motivation and the studio-landing delta for observable behavior.

## Goals / Non-Goals

**Goals:** Reuse shared tokens and components, preserve document order and native scrolling, and keep focus and anchor targets clear of the fixed header.

**Non-Goals:** Add a new illustration asset, a button animation library, a custom scrolling controller, or route-specific copies of the shell.

## Decisions

- **Use viewport minimums rather than fixed heights.** Use a shared panel rule based on the small viewport unit so mobile browser controls don't make the panels taller than intended. Use the existing container, spacing, and split layout within the panels. A fixed height or scroll snapping would make large text and short screens harder to use.
- **Keep header offsets in the shared shell.** Use scroll position to set the fixed header's surface and track its rendered height so wrapped navigation, the hero, `/design`, and hash targets clear it. Reuse the cyan token for the scrolled state and keep the skip link operable above the header. A hard-coded offset would fail if links wrap or text is enlarged.
- **Angle only a decorative footer layer.** Apply the yellow fill and magenta edge to the angled layer. Keep the sitemap and static studio mark in an ordinary responsive grid, with the sitemap first in reading order. Skewing the entire footer would distort its text and focus outlines.
- **Style the native shared button.** Use a border and lower depth edge; collapse the edge through the pressed state without changing the button's layout box. Preserve native activation and visible focus. Avoid scripted press animations or duplicate page-specific button styles. Update the Markdown guide and make the press state demonstrable on `/design` with the production primitive, without triggering an external action.

## Risks / Trade-offs

- Fixed navigation can obscure section headings or focused controls → verify direct hashes, links from either route, and keyboard navigation at narrow and wide widths.
- An angled edge can cause horizontal overflow or crowd content → contain the decorative layer and keep the content clear of the slant.
- Press feedback can disappear for keyboard and reduced-motion users → provide an immediate state change that does not depend on animation and verify keyboard activation separately.

## Migration Plan

No data or hosting changes. The existing build and routing fallback remain sufficient; if needed, revert the UI changes and rebuild the previous static site.
