# Proposal

## Why

The current landing page introduces the studio clearly, but its compact footer and flat controls don't yet feel like a game studio's interface. The supplied studio logo, persistent navigation, and game-inspired status and button treatments can give Panetone Studios a stronger visual identity before launch.

## What Changes

- Split the header and footer into dedicated components. Size the header, hero, and footer by their content, without a viewport-height minimum.
- Replace the header wordmark with the supplied logo at 50px tall. Keep the header fixed and smoothly transition its background to cyan and bottom border to black when the scroll position is above zero; both start transparent. Smoothly scroll to section links without covering their destinations; respect reduced motion.
- Rename Hex to **HexaBit** while preserving `/#hex`. Place a strip of repeated **IN PROGRESS** text above the spotlight. Scroll it left briefly on first view, without a separate label or controls, and keep it static under reduced motion.
- Make the shared footer yellow, with a thin, straight magenta top edge and a black copyright strip directly below. Group the vertical sitemap and contact information on the left, with the logo at the bottom right. Stack them on narrow screens. Replace the standalone Contact section and form with the footer email link and a link to the studio’s Instagram when configured. Make the header Contact link a call to action that jumps to that footer column.
- Show “© 2026 Panetone Studios” in the compact copyright strip.
- Simplify the hero to a flex layout with the studio name and description on the left and the existing placeholder art on the right.
- Give shared action buttons a raised edge that visibly depresses on activation. Keep keyboard focus visible and preserve each action's existing behavior.
- Update the design guide and keep `/design` examples in sync with the shared styles. New game media, playable content, email delivery, and publishing are out of scope.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `studio-landing`: Updates navigation and branding, names HexaBit and adds a project status strip, and defines the footer, copyright strip, and tactile action buttons.

## Impact

- `src/theme.css`, the site shell and dedicated components, the supplied SVG logo, and homepage content in `src/content.js`.
- `docs/design-system.md`, the live reference at `/design`, and browser coverage for responsive layout, navigation, and press feedback.
- No new routes, dependencies, or server endpoints.
