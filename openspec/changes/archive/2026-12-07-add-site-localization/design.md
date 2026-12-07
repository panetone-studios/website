# Design

## Context

Vite builds a static React site with `/` and `/design` under a shared shell. English copy lives partly in `src/content.js` and partly in components, including the fixed header, route metadata, ticker, and footer game. `/design` imports the repository's Markdown guide directly. The shell currently updates the page title and scrolls/focuses destinations in the same effect; localization must not replay the navigation side effects.

## Goals / Non-Goals

**Goals:** Keep English and Brazilian Portuguese easy to edit and available with the initial app bundle. Reuse the shared header, styling, and route structure. Keep localization independent of game state and public contact configuration.

**Non-Goals:** No CMS, CRM, translation backend, locale-aware server rendering, localized URLs, or full Portuguese Markdown guide in this release.

## Decisions

1. **Use `i18next` and `react-i18next` with bundled resources.** Initialize one instance at the app entry before rendering routes. Bundle English and Portuguese JSON resources under `src/locales/`, with separate UI and editorial namespaces per locale. Use stable semantic keys and native i18next interpolation/plural rules for complete sentences. Keep names, contact settings, and media in `src/content.js`; store localizable editorial text in the editorial namespace, so a future CMS can replace that source without owning interface strings. React Intl's ICU formatting and Lingui's extraction workflow are useful but not needed for the size of this catalog. Bundle both languages rather than adding requests and loading states to the switch.
2. **Resolve one stored preference, with English as the default and fallback.** Read and validate the stored locale before initialization; write only supported explicit selections. Handle storage read/write failures without blocking the in-memory switch. Avoid browser-language detection for this release so existing visits without a preference retain the English experience. Use the active locale as the single source of truth for the selector and document language. Update the route title and description independently of the shell's navigation/anchor effect, and don't remount the route tree on locale changes.
3. **Use Radix Select (`@radix-ui/react-select`) for this one control.** The native picker committed a highlighted option on Escape in headed Chromium after a touch open. Use only the standalone Select primitive rather than adopting a UI suite (React Aria) or building and maintaining selection and focus behavior ourselves. Keep Radix's trigger, listbox, option, focus, and keyboard semantics; supply a localized accessible trigger name and expose the selected language by its full name while showing the abbreviation visually. Mark each option with its own language and use a non-color-only active indicator and a decorative Lucide chevron. Bind locale changes to committed selection, not option focus. Use Radix's viewport-aware popup positioning and shared design tokens; keep Contact and the trigger paired as the nav wraps, preserve the fixed header's height measurement, and keep focused targets visible at narrow widths. Verify keyboard, touch, and screen-reader behavior against the WAI-ARIA select-only combobox pattern.
4. **Keep the source Markdown guide in English.** Mark the rendered Markdown region with `lang="en"` and use a localized notice identifying the guide language. Keep interface headings, example copy, and accessible labels outside that region in the UI catalog. This avoids duplicating the contributor guide just to localize page chrome.

## Risks / Trade-offs

- A library supplies behavior but not accessible integration or styling → verify the localized name and selected option, focus visibility and return, Escape after highlighting, successful keyboard/touch selection, and popup fit at 320px. Use at least 24 × 24 CSS pixels for the trigger and options.
- Longer Portuguese labels can wrap the fixed header or overflow the ticker → verify 320px and desktop layouts, keep actions grouped, and size one ticker repeat and its animation offset consistently for both phrases.
- Fallback can hide missing translation coverage → test catalog parity and plural variants while keeping English fallback for runtime resilience.
- A locale update could scroll the route or reset a footer game in progress → separate metadata and navigation effects, avoid locale-based component keys, and test that changing language preserves both the anchor and game progress.
- A one-URL static site does not offer independently shareable or indexable localized pages → treat locale URLs and localized static metadata as separate work. The app updates document metadata after startup.

## Migration Plan

Move existing English strings into the catalogs without changing their meaning, add Brazilian Portuguese, and deploy through the existing static build. No server migration is needed. Reverting the release restores English-only behavior; the unused preference in browser storage is harmless.
