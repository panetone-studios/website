# Proposal

## Why

Panetone's site currently addresses visitors only in English. Adding Brazilian Portuguese makes the studio and HexaBit accessible to more visitors while giving contributors a clear place to edit each language without changing React components.

## What Changes

- Offer US English and Brazilian Portuguese through a compact, accessible dropdown immediately after Contact in the shared header. Use language names rather than flags, a down chevron, and no underline.
- Switch the homepage and shared interface in place, remember the explicit preference, and update the document language and localized metadata without changing existing URLs or hash destinations.
- Keep editable editorial copy and interface translations in separate, version-controlled locale files. Translate the `/design` interface and examples, but retain and identify the written English guide as English until a translation is available.
- Defer a browser-based CMS, CRM integration, and locale-specific URLs to follow-up work. Keep static hosting and the existing public contact configuration.

## Capabilities

### New Capabilities

- `site-localization`: Supported languages, preference handling, accessible language selection, and localized content across the public site.

### Modified Capabilities

- `studio-landing`: Show the current-work ticker in the selected language while retaining its position, animation, and reduced-motion behavior.

## Impact

Touches the React entry point, shared header and footer, homepage, design reference, local content sources, browser metadata, design guide, and unit/browser tests. Adds React localization dependencies but no service or hosting changes.
