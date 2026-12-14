# Design

## Context

See `proposal.md` for motivation and `specs/design-system-reference/spec.md` for acceptance requirements. This is a cross-cutting CSS and font-delivery change, so explicit design decisions are useful before implementation.

Reconciliation note (2026-12-14): the discovery notes and size/layout references below describe this change's original typography baseline. The separate `enhance-responsive-navbar` enhancement now owns header geometry, menu behavior, and the scrolled palette. This change's `Site navigation` delta has been rebased to that final contract verbatim, preserving its plain Inter Contact semantics without introducing additional typography implementation tasks. Keep that navigation block aligned with the main spec after navbar archival rather than restoring the historical 50px-only header. Existing incomplete verification tasks are not completed by this artifact-only reconciliation.

- `src/styles/base.css` defines generic `--font-body`, `--font-label`, and `--font-display` stacks. The root inherits body typography; `.display` currently requests weight 900 with -0.065em tracking, and `.label` requests weight 700.
- `src/theme.css` is the single CSS entry point. There is no current font-loading dependency or font link in `index.html`.
- Shared buttons specify weight 750 but inherit their family. `.nav-links` explicitly uses the mono label stack at the label size; language options render in a Radix portal and cannot safely rely on header inheritance.
- Header Contact is already a semantic link, but carries `.button`. The guide currently instructs contributors to give it button styling; this decision supersedes that presentation, not its navigation behavior.
- The copyright uses the label size without a distinct family. The in-progress About component marks founder occupations with `.label`; those are supporting descriptions rather than section labels.
- `/design` renders `docs/design-system.md` and production component examples. Its UI copy is localized, while the written guide remains English.
- Existing browser checks cover button interaction, the reference page, navigation, and localization. Playwright serves the production build through Vite preview.

## Goals / Non-Goals

**Goals:**
- Make font roles explicit and reusable through the existing CSS architecture.
- Serve licensed fonts without an external runtime service and validate both delivery and actual availability, not just a declared CSS family name.
- Keep the existing type-size scale and layout intact unless font metrics require small readability corrections.

**Non-Goals:**
- No new type-size framework, JavaScript font loader, or viewport-based family switching.
- No new pill component or arbitrary changes to editorial copy, casing, colors, or interactions.
- No redesign or completion of the independent About-section change.

## Decisions

### 1. Use local WOFF2 files and one font-face stylesheet

Place font files and their upstream license notices in `src/assets/fonts/`. Record upstream source/version and included weights and character coverage beside the files. Add `src/styles/fonts.css`, imported before `base.css` through `src/theme.css`, with local `@font-face` definitions and `font-display: swap`.

Prefer upright variable WOFF2 assets for the used weight ranges so existing intermediate weights can be represented without multiple static downloads. Include Latin coverage sufficient for both locales and verify the actual asset coverage rather than inferring it from a filename. Do not download unused italics or additional scripts. If a selected upstream asset has fixed non-weight axes, use its normal-width/default optical configuration rather than introducing new styling axes.

Do not add preloads by default; the stylesheet already participates in the initial application load. Add a preload only if measurement demonstrates a benefit and its URL exactly matches the bundled asset request.

**Alternative:** Google Fonts CSS or a font package. Rejected because a third-party runtime service is unnecessary, and committed local assets avoid adding a package solely for three families.

### 2. Preserve existing tokens and add a small-text role

Set `--font-display` and `--font-body` to Bricolage Grotesque with system sans-serif fallbacks, `--font-label` to JetBrains Mono with system monospace fallbacks, and a new `--font-small` to Inter with system sans-serif fallbacks. Add a shared small-text style using `--font-small` and the existing small size token. Explicitly style code with the mono family.

Use `1rem` as the conventional body-size reference, not as an automatic font-switching threshold. Components select roles semantically; a heading stays Bricolage even when reduced on mobile, and a small mono label stays JetBrains Mono.

| Existing surface | Planned role |
| --- | --- |
| Hero, section headings, subheadings, founder names, paragraphs, lead copy, contact email | Bricolage Grotesque |
| Copyright, small supporting notes, founder occupations | Inter |
| Small navigation links, including header Contact, at the existing label size | Inter |
| Shared action buttons | JetBrains Mono |
| Language selector trigger | JetBrains Mono as a compact action control |
| Language dropdown options | Bricolage Grotesque at conventional body size, explicitly set on the portal content |
| Section labels, footer section labels, project status strip, code, any existing pills | JetBrains Mono |

Change the navigation family without carrying over the label font shorthand as its sole source of typography. Keep its existing size, casing, and spacing unless readability checks justify an adjustment. Explicit button typography must override surrounding navigation inheritance. Replace the occupation's section-label role with the shared supporting-text role without altering occupation content or founder layout.

Keep Contact as the existing `Link` to `#contact` on the current route, using Inter like other small navigation links. Remove its `.button` class and button-only presentation, including raised edge, filled button surface, and press displacement; do not wrap it in a button or assign a button role. Preserve visible keyboard focus, the existing footer focus/scroll behavior, and its position immediately before the language selector. Its importance does not change its navigational semantics. Future button-like treatment is deferred rather than implemented here.

**Alternative:** Select font families by element name or computed size alone. Rejected because semantic headings can be compact labels, and small buttons must remain mono.

### 3. Use real supported weights and tune shared metrics

Replace the display weight 900 with Bricolage Grotesque's supported 800 maximum. Retain or normalize the existing 650, 700, and 750 weights only within the ranges supplied by each face; do not depend on synthetic weights. Review the current negative display tracking and tight line height using the actual fonts, English titles, Portuguese titles, and founder names.

Keep current size tokens as the baseline. Correct metrics in shared styles before adding component exceptions. Continue using the header's existing measured-height behavior; font loading and locale changes must not leave section offsets stale.

**Alternative:** Keep all existing metrics unchanged. Rejected because metrics designed around Arial Black and system fonts may clip or crowd the chosen families.

### 4. Make the reference demonstrate production roles

Expand the guide's Typography section with family names, role precedence, fallbacks, and supported-weight guidance without duplicating token values. Add a small specimen group to `DesignPage.jsx` using production heading/body/small/mono styles, `Button`, and `SectionLabel`. Reuse the existing live code examples where possible; no pill implementation is needed to explain its mono role.

Revise the guide's Components and accessibility section to remove the instruction to style Contact as a button. Explain that small navigation links use Inter while action buttons use JetBrains Mono. Update the existing design browser test that equates Contact's background with the shared button surface; retain button-surface checks for actual shared buttons and add Contact-specific link/font/presentation assertions.

Put any new specimen titles or descriptions in both UI locale files. Keep layout-only specimen CSS in `src/pages/design.css`; it must not redefine font families independently of production tokens.

**Alternative:** A separate static specimen with hard-coded fonts. Rejected because it could drift from the homepage.

### 5. Test loading separately from computed font assignment

Add `tests/browser/typography.spec.js` or extend the relevant existing browser files. Check expected computed families on representative production elements, then explicitly load/check the corresponding `FontFace` entries with representative English and Portuguese strings. Assert successful same-origin font responses; a computed CSS family alone does not prove that a file was loaded.

Intercept font requests in a separate fallback test and verify that text, navigation, language selection, and buttons remain usable. Exercise both routes and locales at mobile and desktop widths, and verify section targeting after fonts load. Include manual browser checks at 200 percent zoom and visual review of Portuguese diacritics and the copyright symbol, because computed styles alone cannot prove glyph appearance or visual quality.

**Alternative:** Screenshot-only or CSS-only checks. Rejected because either can miss failed font loading or fallback rendering.

## Risks / Trade-offs

- Font payload increases → Include only needed upright faces, weights, and Latin coverage; inspect production asset sizes and avoid speculative preloads.
- Font swapping changes line breaks and header height → Use suitable fallback stacks, confirm header remeasurement after load, and test delayed font responses and section navigation.
- A subset omits accented glyphs → Verify coverage and render Portuguese sample text across all three families, including `ã`, `ç`, `é`, and `©`.
- Global navigation typography cascades into buttons or portaled options → Assign those roles explicitly and test on both routes.
- Typography overlaps ongoing About work → Preserve its structure and data; limit edits to font-role assignment and metrics, and rerun its existing layout/localization checks.
- Automated family checks pass while fallback glyphs render → Combine font loading assertions with manual visual review.

## Migration Plan

1. Add licensed local assets and the font-face import without removing existing fallback stacks.
2. Update shared tokens and role rules, then typography-specific component assignments and metrics.
3. Update the guide and bilingual specimens, add browser checks, and run all repository checks against a fresh build.
4. Deploy through the existing static-site build; no data migration or configuration change is needed.
5. If rollback is necessary, revert only this change's font assets and typography/documentation/test edits. Preserve unrelated About work and other user changes.
