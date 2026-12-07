# Panetone design system

Panetone Studios makes games as a form of artistic expression. The site should feel like a colorful print spread: bold shapes and compact labels, with room for the artwork and copy to breathe.

## Palette

Use ink and paper for readable text and foundational surfaces. Use cyan, magenta, and yellow as bold accents and section backgrounds; pair saturated surfaces with ink and verify WCAG AA text contrast. Never rely on color alone to convey an action or state.

## Typography

Use the display style for editorial headlines and the body style for reading. Use compact labels to give sections a sense of sequence; keep long copy at a readable measure.

## Spacing and layout

Use the shared page container and grid to line up sections. Stack columns when space is tight and use the spacing scale for gaps instead of adding one-off margins. Keep the fixed header in separate rounded panels with clear gaps: studio logo on the left, section navigation centered in the header, and the studio email and language selector on the right. Give the navigation and email panels a thin ink border at all scroll positions. At the top of the page, leave the panel backgrounds transparent. Once the page scrolls, reveal the logo panel’s border, fill the panels with cyan and give each a small magenta offset shadow. Keep section links in their normal capitalization rather than all caps. On phones, hide the center panel without adding a menu; keep the logo and email controls visible and leave the section links in the footer sitemap. Reserve the header’s measured height so section targets and focused content are not hidden. Keep the hero and footer content-sized. In the hero, put the name and introduction together beside the artwork and stack them on narrow screens. Group the footer sitemap and contact columns on the left, with the logo launch area and controls on the right. On narrow screens and landscape phones, stack the sitemap, contact information, and launch area in that order. Reserve the launch space even after the logos are gone. Let the pieces move across the yellow footer behind the links, not over them. Shuffle cyan, magenta, and ink wrappers; avoid yellow against the yellow panel. Separate the yellow footer from the preceding section with a thin magenta rule. Keep the copyright strip directly below the footer.

## Components and accessibility

Reuse shared section labels, links, and buttons. Use links to navigate and buttons to act. Show the header email as plain text without the raised button treatment. Copy the full address on click, tap, or keyboard activation, and announce the result without moving focus. Keep the address visible as visitors scroll; use the compact type size and let it wrap on narrow screens if needed. Give shared buttons a raised edge that depresses while pressed without shifting nearby content. Keep focus visible on both light and dark surfaces and keep the document order the same as the reading order. Use Lucide for interface icons: import only the icons you need from `lucide-react` and give icon-only controls an accessible name. Keep the footer email selectable and linked to the visitor’s email app; show Instagram only when the verified profile URL is configured.

Place the language selector immediately to the right of the studio email in the same panel, even when the address wraps. Right-align the short locale code next to a down chevron, without an underline. Reserve space for the widest code so switching languages doesn't shift the header. Use the shared button radius for the selector and its popup. Use full language names in the dropdown and identify the selected option with a yellow background and a dot. Keep the keyboard focus outline, but don't add an outline for pointer hover. Keep the localized control name available to assistive technology. Show focus clearly, provide targets of at least 24 by 24 CSS pixels, and let Escape close the dropdown without changing the language.

## Motion

Use SVG motion as decoration, not navigation. Keep the artwork meaningful as a static composition, respect reduced motion, and never make visitors wait for text or controls to appear. Use native smooth scrolling for section links. Fade the header panel backgrounds and shadows in on scroll and out when returning to the top. Keep the controls fully opaque and skip the fade with reduced motion. When a header section link is hovered or receives keyboard focus, draw an ink underline from left to right beneath the full label without shifting the layout. Show the underline instantly with reduced motion and keep the keyboard focus outline. Fade in the language dropdown and rotate its chevron a half turn on open and back on close. Skip these animations when reduced motion is enabled. Repeat the localized project status (IN PROGRESS or EM ANDAMENTO) across the status strip. Loop the strip to the left once it comes into view, with each cycle under five seconds. Keep it static with reduced motion and hide repeating copies from assistive technology.

The footer logo game releases its stack in a short, bouncy gravity drop when the yellow panel is fully visible, or when its bottom comes into view on shorter screens. Sweeping the mouse across the released pile nudges and spins the logos without taking a bite. Each logo is a button: click, tap, or use the keyboard to take a bite. Keep the logos still but playable with reduced motion, and hand focus to another logo (or the game region) when a focused logo disappears. Play a short crunch only after a bite, never on load or motion, and put the speaker toggle in the bottom-right corner of the footer.

## Source of truth

Token values, responsive layout rules, and component behavior live in the shared stylesheet and components. Change those sources rather than copying values into a page or this guide. The live examples at the end of the design reference use the production styles and components.
