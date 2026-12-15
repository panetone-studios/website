# Panetone design system

Panetone Studios makes games as a form of artistic expression. The site should feel like a colorful print spread: bold shapes and compact labels, with room for the artwork and copy to breathe.

## Palette

Use ink and paper for readable text and foundational surfaces. Use cyan, magenta, and yellow as bold accents and section backgrounds; pair saturated surfaces with ink and verify WCAG AA text contrast. Never rely on color alone to convey an action or state.

The scrolled header uses its own deep-cyan surface with paper text and icons, meeting WCAG AA for normal text. Keep the global cyan accent unchanged elsewhere. Hover and keyboard focus retain paper text on this deep surface and reveal a paper underline instead of changing to yellow.

## Typography

Use Bricolage Grotesque for editorial headlines, subheadings, and conventional-sized reading text. Use Inter for small supporting copy, founder occupations, copyright, and small navigation links, including Contact. Use JetBrains Mono for action buttons, pills, compact section labels, status-strip text, and code. The language selector trigger is a compact action control and uses JetBrains Mono; its full-name options use the body style.

Choose fonts by role, not by viewport or computed size: a small button remains mono and a compact editorial heading remains Bricolage Grotesque. Use the shared display, body, small-text, and label styles rather than defining component-specific font stacks. Keep long copy at a readable measure. Use only weights supported by the included faces; the display style uses Bricolage Grotesque's supported bold weight, not a synthetic heavier face. Asset metadata and licensed ranges are recorded in `src/assets/fonts/README.md`.

Fonts are self-hosted and swap in after visible fallback text. Preserve system sans-serif fallbacks for reading and small text and monospace fallbacks for mono roles. Verify Portuguese accents, punctuation, and symbols when changing font assets.

## Spacing and layout

Use the shared page container and grid to line up sections. Stack columns when space is tight and use the spacing scale for gaps instead of adding one-off margins. The shared header stays fixed and transparent with ink text at the top, with an expanded logo and generous vertical padding. After any scrolling, the navigation turns cyan with paper text, and its logo and padding shrink. Three thin rules stack below that cyan surface: yellow, magenta, and finally ink. Reserve the expanded header's space in the document to prevent scroll feedback; measure its current height for section targets and focused content. Keep the hero and footer content-sized. In the hero, put the name and introduction together beside the artwork and stack them on narrow screens.

Place About immediately after the hero in a full-width yellow band with ink text. Use the shared gutters, section padding, and split grid: a display heading on the left and a short lead paragraph starting near the top of the heading on the right. Stack the heading first when space is tight. Keep the studio name together where it fits, but allow it to wrap rather than overflow.

Follow About with a full-width magenta Manifesto band in ink. Use the same split grid and section padding: a large left-aligned heading on the left and one reading-width passage at a time on the right when the panel can stick. Keep the copy in reading order and use the same four passages in both languages. The closing line is its own passage, not a label or call to action.

Lead the paper footer with a generous game section: a top-left “Take a bite!” heading with a cyan accent, secondary-grey “It’s free” subtitle, and larger responsive panetones in a dedicated play area. The shared secondary text token is ink at 75% opacity. Keep the introduction and sound control outside moving-piece bounds. Reserve the play space even after all logos are gone. Shuffle cyan, magenta, and yellow artwork, replacing all dark logo details rather than tinting only the wrappers.

Separate the game from its information with three inset, static cyan, magenta, and yellow rules aligned to the shared gutters. Group Site and Projects toward the left and the magenta email at the right on wide screens, with magenta Bricolage headings and Inter links. Links turn cyan and reveal an underline from left to right on hover or keyboard focus, without animation for reduced motion. Site links to the current page's top, About us, Our Manifesto, and Design System. Projects lists HexaBit, ATHID, and Zumbizim; unpublished projects have minimal landing-page placeholder sections. Stack the columns on narrow screens. Keep the paper closing row's copyright left and linked “Made with ❤️ by Er9” credit right, stacking on phones. Separate it with the shared translucent ink border. All dimensions and colors use CSS tokens.

## Components and accessibility

The shared footer owns its game, information, and copyright components in that reading order on both routes. Keep footer-owned components nested under `src/components/Footer/`, each with its own folder and named export.

Reuse shared section labels, links, and buttons. Use links to navigate and buttons to act. Keep the header’s Contact resource as an Inter navigation link to the current route's footer, without button styling or a surrounding button. Defer any future button-like Contact treatment to a separate design decision. Give shared action buttons a raised edge that depresses while pressed without shifting nearby content; compact footer icon controls remain unraised. Keep focus visible on both light and dark surfaces and keep the document order the same as the reading order. Use Lucide for interface icons: import only the icons you need from `lucide-react` and give icon-only controls an accessible name. The footer contact column is email-only: show the studio email as selectable text and a clickable link, without phone or social links.

Place an independently named email-copy button after the email link. Copy only on explicit activation, announce success only after writing succeeds, and show a polite manual-copy instruction when clipboard access fails or is unavailable. Keep focus on the button and preserve selectable mailto text.

Place the language selector immediately to the right of Contact on desktop, stacking them in the mobile panel. Right-align the full language name beside a language icon and down chevron, without an underline. Render only the active translation in header labels and the language trigger: size them to their visible content, not hidden copies of longer translations. Allow natural reflow when switching languages and keep underlines aligned with the visible labels. Use the shared button radius for the selector and its popup. Use full language names in the dropdown and identify the selected option with a yellow background and a dot. Keep the keyboard focus outline, but don't add an outline for pointer hover. Keep the localized control name available to assistive technology. Show focus clearly, provide targets of at least 24 by 24 CSS pixels, and let Escape close the dropdown without changing the language.

The header lists Projects, About us, Our Manifesto, and Contact. Projects is a disclosure with a chevron and real links sourced from the footer's project data. Support arrow keys, Escape, outside-pointer dismissal, and ordinary Tab navigation. Header links reveal a footer-style underline on hover and keyboard focus, turning cyan on paper and retaining paper text on the scrolled deep-cyan surface. On narrow screens, a separate mobile menu uses Lucide Menu and X icons with a generous touch target. Its dropdown panel closes on navigation or Escape; Escape returns focus to the toggle. It remains a non-modal disclosure, not a focus-trapping dialog.

## Motion

Animate the header logo and vertical padding together when crossing the top-of-page boundary, without moving the document's reserved header space. At the top, Contact has three staggered star twinkles: each grows, rotates, shrinks, and reappears at a new position around the text. Keep the text color stable apart from ordinary hover and focus feedback. Limit each burst to five seconds and then hide the stars. Scrolling cancels the burst immediately; returning to the top starts a fresh burst. On mobile, start only when Contact becomes visible; closing and reopening the menu must not reset the current burst's deadline. Reduced-motion users get static stars instead. Sparkles are decorative, cannot intercept pointers, consume no layout space, and never move the text or its neighbors.

Use SVG motion as decoration, not navigation. Keep the artwork meaningful as a static composition, respect reduced motion, and never make visitors wait for text or controls to appear. Use native smooth scrolling for section links and a short background transition for the header. As the cyan header appears, reveal its rules from left to right with staggered starts so each finishes before the next. Show the rules instantly with reduced motion. Fade in the language dropdown and rotate its chevron a half turn on open and back on close. Skip these animations when reduced motion is enabled. Repeat the localized project status (IN PROGRESS or EM ANDAMENTO) across the status strip. Loop the strip to the left once it comes into view, with each cycle under five seconds. Keep it static with reduced motion and hide repeating copies from assistive technology.

On mobile, use Motion to give the navigation panel a short rise and fade on open and a brief exit on dismissal. Make the departing panel inert immediately. Following a link closes it without waiting, and reduced motion opens and closes it instantly. Keep the desktop navigation still.

Reveal the About heading once when it enters view. Use Motion to let the split letters rise and settle in a short stagger without hiding the text or moving the paragraph. Keep one accessible heading and preserve normal wrapping. If the two-column panel fits in the visible viewport below the fixed header, let it stick briefly and then release before the Manifesto. Never intercept scrolling or hold up navigation. Use normal flow for narrow or short layouts and skip both effects with reduced motion.

Hold the Manifesto panel below the fixed header while ordinary scrolling reveals its four passages in place. Upward scrolling reverses the sequence; continuing past the closing line releases the panel before HexaBit. Keep every passage in the accessibility reading order without live announcements. When motion is reduced or the viewport cannot comfortably fit the panel, present all copy in normal flow.

The footer logo game releases its stack in a short, bouncy gravity drop when the game section is fully visible below the fixed header, or when its bottom comes into view on shorter screens. Do not wait for the information or copyright sections. Keep physics and pointer sweeps within the dedicated play area, never over the introduction, information, or closing row. Sweeping the mouse across the released pile nudges and spins the logos without taking a bite. Each logo is a button: click, tap, or use the keyboard to take a bite. Keep the logos still but playable with reduced motion, and hand focus to another logo (or the game region) when a focused logo disappears. Play a short crunch only after a bite, never on load or motion, and put the speaker toggle in the bottom-right corner of the game section.

## Source of truth

Token values, responsive layout rules, and component behavior live in the shared stylesheet and components. Change those sources rather than copying values into a page or this guide. The live examples at the end of the design reference use the production styles and components.
