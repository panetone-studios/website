# Proposal

## Why

The current landing page introduces the studio clearly, but its compact footer and flat controls don't yet feel like a game studio's interface. A taller opening and closing, persistent navigation, and tactile controls can give Panetone Studios a stronger visual identity before launch.

## What Changes

- Give the homepage hero and shared footer a full or near-full viewport height without clipping content on short or narrow screens.
- Make the shared footer yellow, with a thin magenta top edge that follows the slant of the panel. Put the sitemap on the left and the studio logo on the right when space allows; stack them on narrow screens. Keep the content upright.
- Fix the shared header to the top of the viewport. Start transparent and use the existing cyan as the blue surface after scrolling; keep section destinations clear of the header.
- Give shared action buttons a raised edge that visibly depresses on activation. Keep keyboard focus visible and preserve each action's existing behavior.
- Update the design guide and keep `/design` examples in sync with the shared styles. Changes to Hex content or playability, email delivery, and publishing are out of scope.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `studio-landing`: Defines viewport-scale hero and footer panels, the fixed header's scroll states, the footer's layout and visual treatment, and tactile shared action buttons.

## Impact

- `src/theme.css`, the shared site shell and button styles, the landing-page layout, and reuse of the studio mark.
- `docs/design-system.md`, the live reference at `/design`, and browser coverage for responsive layout, navigation, and press feedback.
- No new routes, dependencies, server endpoints, or content changes.
