# Design

## Context

`Header` is shared by `/` and `/design`. It measures its fixed height into `--header-height`, which the shell uses for the main offset and document scroll padding. It currently tracks scroll position to paint one cyan surface and reveal three full-width rules. The footer already uses the configured address and `directEmail(studio.email)`; the header currently jumps to `#contact`. See [proposal.md](proposal.md) for motivation.

## Goals / Non-Goals

- Keep sizing, focus, dropdown placement, and hash navigation working as the fixed header changes layout.
- Keep contact configuration and mailto generation shared; do not add a second address or edit localized copy to embed it.
- Do not change hero artwork, footer behavior, or language selection and persistence.

## Decisions

1. **Three siblings in a shared layout.** Keep the home link, primary `nav`, and contact/language group as siblings in visual and tab order. Use equal outer grid tracks on wide layouts so the middle panel is centered even though the email group is wider than the logo. Use the existing surface, spacing, and radius tokens. Track whether the page has scrolled without measuring layout on scroll. Leave the panel backgrounds transparent at zero scroll; otherwise use cyan and a hard magenta offset shadow, without affecting layout. Preserve the `ResizeObserver` and scroll-padding contract.
2. **Hide only the center panel on phones.** Switch to two panels at a content-fit breakpoint before the wide tracks collide. Use compact shared spacing at narrow widths. Let longer configured addresses wrap rather than truncating or horizontally scrolling; keep the language trigger beside it and reserve its widest code. Avoid clipping panel overflow so keyboard focus and the dropdown stay visible. Do not introduce a menu or leave invisible section links in the tab order.
3. **Copy the email from plain text.** Use a native control for pointer and keyboard activation, but omit shared button styling and render `studio.email` in the compact type size. Copy via the Clipboard API and report success or denial in a localized status region without shifting layout or focus. If copying is unavailable, point to the selectable footer mailto address. Keep `#contact` available for existing direct links.
4. **Scope the motion to header section labels.** Use a decorative CSS underline anchored to the start of each label, growing across its width without affecting layout. Use shared ink and motion tokens, show it for hover and `:focus-visible`, and gate its transition on the reduced-motion preference. Preserve the normal focus outline and footer link styling. Use the labels’ original capitalization in the header instead of the shared uppercase treatment.

## Risks / Trade-offs

- **Narrow widths and longer addresses:** Check geometry at 320px in both languages and with a longer configured address. Allow wrapping and remeasure the header rather than letting the email collide with the logo or selector.
- **Fixed header obscures targets:** Check direct hashes and section-link navigation on both routes after responsive reflow. Keep the existing shell offset and document scroll padding driven by the measured header.
- **Less immediate section access on phones:** Keep the footer sitemap available and the ordinary page scroll unchanged.

## Migration Plan

Deploy the header, guide, and updated browser checks together. No configuration or route migration is required; the existing public email setting and `#contact` anchors remain valid.
