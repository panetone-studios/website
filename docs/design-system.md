# Panetone design system

Panetone Studios makes games as a form of artistic expression. The site should feel like a colorful print spread: bold shapes and compact labels, with room for the artwork and copy to breathe.

## Palette

Use ink and paper for readable text and foundational surfaces. Use cyan, magenta, and yellow as bold accents and section backgrounds; pair saturated surfaces with ink and verify WCAG AA text contrast. Never rely on color alone to convey an action or state.

## Typography

Use Bricolage Grotesque for editorial headlines, subheadings, and conventional-sized reading text. Use Inter for small supporting copy, founder occupations, copyright, and small navigation links, including Contact. Use JetBrains Mono for action buttons, pills, compact section labels, status-strip text, and code. The language selector trigger is a compact action control and uses JetBrains Mono; its full-name options use the body style.

Choose fonts by role, not by viewport or computed size: a small button remains mono and a compact editorial heading remains Bricolage Grotesque. Use the shared display, body, small-text, and label styles rather than defining component-specific font stacks. Keep long copy at a readable measure. Use only weights supported by the included faces; the display style uses Bricolage Grotesque's supported bold weight, not a synthetic heavier face. Asset metadata and licensed ranges are recorded in `src/assets/fonts/README.md`.

Fonts are self-hosted and swap in after visible fallback text. Preserve system sans-serif fallbacks for reading and small text and monospace fallbacks for mono roles. Verify Portuguese accents, punctuation, and symbols when changing font assets.

## Spacing and layout

Use the shared page container and grid to line up sections. Stack columns when space is tight and use the spacing scale for gaps instead of adding one-off margins. The shared header stays fixed and transparent at the top. After scrolling, the navigation turns cyan. Three thin rules stack below that cyan surface: yellow, magenta, and finally ink. Reserve its measured height so section targets and focused content are not hidden. Keep the hero and footer content-sized. In the hero, put the name and introduction together beside the artwork and stack them on narrow screens.

Lead the paper footer with a generous game section: a top-left “Take a bite!” heading with a cyan accent, secondary-grey “It’s free” subtitle, and larger responsive panetones in a dedicated play area. The shared secondary text token is ink at 75% opacity. Keep the introduction and sound control outside moving-piece bounds. Reserve the play space even after all logos are gone. Shuffle cyan, magenta, and yellow artwork, replacing all dark logo details rather than tinting only the wrappers.

Separate the game from its information with three inset, static cyan, magenta, and yellow rules aligned to the shared gutters. Group Site and Projects toward the left and the magenta email at the right on wide screens, with magenta Bricolage headings and Inter links. Links turn cyan and reveal an underline from left to right on hover or keyboard focus, without animation for reduced motion. Site links to the current page's top, About us, Our Manifesto, and Design System. Projects lists HexaBit, ATHID, and Zumbizim; manifesto and unpublished projects reserve future section anchors. Stack the columns on narrow screens. Keep the paper closing row's copyright left and linked “Made with ❤️ by Er9” credit right, stacking on phones. Separate it with the shared translucent ink border. All dimensions and colors use CSS tokens.

## Components and accessibility

The shared footer owns its game, information, and copyright components in that reading order on both routes. Keep footer-owned components nested under `src/components/Footer/`, each with its own folder and named export.

Reuse shared section labels, links, and buttons. Use links to navigate and buttons to act. Keep the header’s Contact resource as an Inter navigation link to the current route's footer, without button styling or a surrounding button. Defer any future button-like Contact treatment to a separate design decision. Give shared action buttons a raised edge that depresses while pressed without shifting nearby content; compact footer icon controls remain unraised. Keep focus visible on both light and dark surfaces and keep the document order the same as the reading order. Use Lucide for interface icons: import only the icons you need from `lucide-react` and give icon-only controls an accessible name. The footer contact column is email-only: show the studio email as selectable text and a clickable link, without phone or social links.

Place an independently named email-copy button after the email link. Copy only on explicit activation, announce success only after writing succeeds, and show a polite manual-copy instruction when clipboard access fails or is unavailable. Keep focus on the button and preserve selectable mailto text.

Place the language selector immediately to the right of Contact and keep them together when navigation wraps. Right-align the short locale code next to a down chevron, without an underline. Reserve space for the widest code so switching languages doesn't shift the header. Use the shared button radius for the selector and its popup. Use full language names in the dropdown and identify the selected option with a yellow background and a dot. Keep the keyboard focus outline, but don't add an outline for pointer hover. Keep the localized control name available to assistive technology. Show focus clearly, provide targets of at least 24 by 24 CSS pixels, and let Escape close the dropdown without changing the language.

## Motion

Use SVG motion as decoration, not navigation. Keep the artwork meaningful as a static composition, respect reduced motion, and never make visitors wait for text or controls to appear. Use native smooth scrolling for section links and a short background transition for the header. As the cyan header appears, reveal its rules from left to right with staggered starts so each finishes before the next. Show the rules instantly with reduced motion. Fade in the language dropdown and rotate its chevron a half turn on open and back on close. Skip these animations when reduced motion is enabled. Repeat the localized project status (IN PROGRESS or EM ANDAMENTO) across the status strip. Loop the strip to the left once it comes into view, with each cycle under five seconds. Keep it static with reduced motion and hide repeating copies from assistive technology.

The footer logo game releases its stack in a short, bouncy gravity drop when the game section is fully visible below the fixed header, or when its bottom comes into view on shorter screens. Do not wait for the information or copyright sections. Keep physics and pointer sweeps within the dedicated play area, never over the introduction, information, or closing row. Sweeping the mouse across the released pile nudges and spins the logos without taking a bite. Each logo is a button: click, tap, or use the keyboard to take a bite. Keep the logos still but playable with reduced motion, and hand focus to another logo (or the game region) when a focused logo disappears. Play a short crunch only after a bite, never on load or motion, and put the speaker toggle in the bottom-right corner of the game section.

## Source of truth

Token values, responsive layout rules, and component behavior live in the shared stylesheet and components. Change those sources rather than copying values into a page or this guide. The live examples at the end of the design reference use the production styles and components.
