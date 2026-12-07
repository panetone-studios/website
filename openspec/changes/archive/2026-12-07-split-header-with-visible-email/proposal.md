# Proposal

## Why

Visitors should be able to see how to email Panetone Studios without scrolling to the footer or opening a menu. Separating the fixed header into smaller panels gives the email a dedicated place without putting a single full-width bar over the artwork.

## What Changes

- Split the fixed desktop header into three visibly separate rounded panels: studio logo at left, section navigation centered in the header, and the visible studio email and language selector at right. Leave the panel surfaces transparent at the top. After scrolling, give each a cyan fill and a small magenta offset shadow.
- Replace the header's Contact jump link with the full configured email address styled as plain text. Activating it copies the address and gives localized feedback. Keep the footer email link and its direct contact anchor.
- On phones, hide the section links without introducing a hamburger menu. Keep the logo, full email, and language selector visible; footer navigation stays available.
- Keep navigation labels in their natural capitalization and draw an ink stroke from left to right beneath the entire label on hover or keyboard focus. Show the stroke immediately when reduced motion is enabled.
- Leave the hero and its artwork motion unchanged.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `studio-landing`: Replace the full-width header and Contact jump with a responsive split header, persistent copyable email, and animated section-link underline.
- `site-localization`: Keep the language selector next to the full email address and verify sizing and keyboard order in both locales.

## Impact

The shared header affects `/` and `/design`. Update header markup and styles, the design-system guide rendered at `/design`, and browser coverage for layout, contact, navigation, and localization. Reuse the current email configuration and language selector; no new dependencies or routes are needed.
