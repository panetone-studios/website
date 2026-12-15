# Design

## Context

`src/pages/LandingPage.jsx` already renders a yellow `#about` section after the upcoming projects. It uses `.container`, `.split`, `.section-space`, `.display`, and `.lead`. `SiteShell` focuses hash targets and scrolls to them using the shared scroll padding set from the measured header height (`--header-height`). See `proposal.md` for the rationale and the `studio-landing` delta for behavior.

## Goals / Non-Goals

- **Goals:** Keep the page rhythm and navigation intact. Give the headline a short stagger without animating the whole section. Give it a little room to land without making visitors read on a timer.
- **Non-goals:** New graphics, another section label, animated paragraph text, full-screen pinning, scroll interception, or a reusable text-animation library.

## Decisions

### A yellow print spread

Use the existing palette: yellow `#f6da1d`, ink `#171616`, paper `#fff9eb`, cyan `#1f99cb`, and magenta `#dd4c68`. About uses yellow and ink only (approximately 12.87:1 contrast). The bright band is the transition from the hero to the ink project section; no gradient, card, eyebrow, or extra color accent is needed. The shared Bricolage Grotesque display and lead styles provide hierarchy, with left-aligned text and the existing lead measure. Let the headline balance and wrap naturally in both languages with no forced line breaks.

```text
Wide — shared gutters and split grid       Narrow — shared gutters
┌───────────────────────────────────┐      ┌───────────────────┐
│  Welcome heading   Studio copy    │      │  Welcome heading  │
│                                   │      │  Studio copy      │
└───────────────────────────────────┘      └───────────────────┘
```

Extract the section to `src/components/AboutSection/` with a named barrel export and styles imported through `src/theme.css`. Move its single instance directly after the hero. Remove the existing visible section label rather than competing with the greeting. Update `studio.aboutTitle` and `studio.about` in both editorial resources. Keep the supplied English greeting and wording, correcting the article, capitalization, and spelling in “a Brazilian” and “creativity.” Use “Olá! Boas-vindas à Panetone Studios!” and “A Panetone Studios é uma empresa brasileira de jogos indie movida pela curiosidade, pela criatividade e pela paixão pelo que fazemos.” for Brazilian Portuguese. Preserve `#about` as the named, programmatically focusable section; leave the shared routing and localization flow in place.

### A split-text heading, not a scrolling text effect

Use the existing `motion/mini` dependency and a one-shot `IntersectionObserver`. Let letters rise a small distance and settle in reading order, with a bounded stagger and no invisible starting state. Split by grapheme to preserve accents and group glyphs into words to preserve wrapping. Keep the complete localized name on one semantic `h2` and hide the decorative segmentation from assistive technology. Keep the paragraph and layout stationary. Render the resting state by default, skip the effect without browser support, and turn it off immediately when reduced motion is enabled. Do not replay on scrolling back, resizing, or changing language.

### A short, native sticky interval

Keep the outer section in document flow as the anchor. Stick only its inner content panel below the measured fixed header, allowing its own section to constrain when it releases. Use a short scroll distance (start with the shared `--space-4`), not an extra viewport or a time delay. Enable it only at the shared two-column breakpoint, with motion allowed and the padded panel fitting in the usable viewport. If a fit check is needed, observe panel size and viewport/header changes and avoid reading layout on every scroll. Let the narrow, short, enlarged-text, and reduced-motion layouts fall back to normal flow whenever sticky would compromise readability. Reuse the root scroll padding; do not double the header offset with a second full header scroll margin. Keep anchor focus visible and do not clip the section outline.

## Risks / Trade-offs

- **Translated words, accents, or enlarged text can wrap poorly when split or outgrow the hold** → Keep normal wrapping, avoid clipping ancestors and fixed panel heights, and check both locales at 320 CSS pixels, on a short wide screen, and at 200% zoom or text size.
- **Extra yellow space can feel like a forced pause** → Bound it to a token-sized interval, remove it with the static fallback, and review the transition into the existing status strip at normal and fast scrolling speeds.
- **Duplicated text or invisible initial content can harm accessibility** → Use one accessible heading, animate only transforms, keep a readable initial state, and check keyboard navigation and anchor focus from both routes. No extra controls or announcements are needed.
- **The active typography change references an older About rebuild** → The current checkout contains the simple inline section, not the founder composition described in that change. Preserve shared typography and leave the typography change’s artifacts untouched.

## Migration Plan

No data or route migration. Ship the locale updates, section move, and styles together. If the reveal or hold needs to be withdrawn, disable those enhancements independently; the static section and `/#about` still work.
