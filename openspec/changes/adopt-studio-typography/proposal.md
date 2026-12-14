# Proposal

## Why

The studio has selected Bricolage Grotesque, Inter, and JetBrains Mono, but the application still uses generic system, display, and monospace stacks. Establishing shared font roles will make the homepage and design reference reflect that identity consistently while preserving readability in English and Brazilian Portuguese.

## What Changes

- Self-host licensed WOFF2 font assets with English and Brazilian Portuguese coverage, readable fallbacks, and non-blocking font swapping.
- Use Bricolage Grotesque for headings, subheadings, and conventional-sized body text; Inter for small supporting text; and JetBrains Mono for buttons, pills, compact labels, the status strip, and code.
- Use Inter for small navigation links, including Contact. Keep Contact as a link to the current route's footer and remove its shared button styling; defer any future button-like treatment to a separate decision.
- Extend the existing shared typography tokens with a small-text role and apply roles explicitly, rather than switching fonts automatically based on viewport or computed size.
- Review supported weights, heading tracking, line heights, wrapping, and control widths for the selected fonts.
- Document the roles in the written guide and add localized, production-style typography specimens to `/design`.
- Verify font loading, role assignment, fallback readability, bilingual glyph coverage, and responsive layout.
- Keep routes, editorial content, colors, logo artwork, interaction behavior, and page structure unchanged. Do not introduce a new pill component solely for this change.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `design-system-reference`: Establish shared typography roles and font delivery behavior across the site, and require the reference to document and demonstrate those production roles.
- `studio-landing`: Keep header Contact as an Inter navigation link without button styling, preserving its footer destination and focus behavior.

## Impact

- Font assets and license notices; a font-face stylesheet imported through `src/theme.css`; shared tokens and typography rules in `src/styles/base.css`.
- Typography-specific styles in shared buttons, navigation, language selection, copyright, and any existing small supporting text, including founder occupations in the in-progress About section.
- Header Contact link presentation and its browser assertions; retire the written guide's instruction to give Contact the shared button appearance during implementation.
- `docs/design-system.md`, `src/pages/DesignPage.jsx`, associated specimen styles, and both UI locale files.
- Playwright typography coverage alongside existing design, landing, and localization checks. No new runtime dependency, API, or route is expected.
- The separate `rebuild-about-section` change and current uncommitted work must be preserved; this change only adjusts typography roles where they overlap.
- Reconciliation on 2026-12-14 rebases the `Site navigation` delta onto the final contract from `enhance-responsive-navbar`, including the 128px/50px header and deep-cyan scrolled state. This preserves the navbar baseline when this change is synchronized later; it does not add navbar implementation work to typography scope. Contact remains a plain Inter link, and this change's unfinished verification tasks remain open.
