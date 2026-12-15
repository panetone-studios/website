# Proposal

## Why

The current About section comes after the projects. Move the studio’s welcome directly below the hero so visitors meet the Brazilian indie team before browsing its work.

## What Changes

- Replace the existing About copy with a welcome heading and one short studio introduction in English and Brazilian Portuguese. Keep the hero’s statement about making games as artistic expression.
- Move `/#about` immediately below the hero, before the current-work strip and HexaBit. Preserve its header and footer links and focus behavior.
- Use a full-width yellow band with shared gutters and section padding. Place the heading left and paragraph right on wide screens, stacking heading first on narrow screens.
- Give the heading one staggered split-text entrance and the copy a brief sticky reading interval where it fits. Keep the paragraph still and let visitors scroll freely. Provide a static reduced-motion experience.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `studio-landing`: Update the About section’s content, position, layout, and motion behavior.

## Impact

Affects homepage composition, locale editorial resources, the visual guide, and landing, localization, and navigation checks. No new route, changes to the hero or project content, or changes to the localization contract. Reuse the site's Motion dependency for the title reveal; no additional animation dependency is needed.
