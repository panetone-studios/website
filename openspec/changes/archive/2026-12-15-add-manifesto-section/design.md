# Design

## A magenta spread below About

Use the existing magenta surface and ink text (4.57:1 contrast) to move from the yellow About band into the ink project spotlight. Keep the page gutters, split grid, and Bricolage Grotesque. The large, left-aligned heading anchors the spread; the right column gives each passage a readable measure. No page counters, labels, or extra decoration compete with the text. The closing line gets its own passage in both languages.

## Native scrolling and stable destinations

Keep the outer section in normal flow for hash navigation. Pin its inner panel with CSS sticky below the measured header, and use Motion scroll progress to select the active passage in either direction. The outgoing text disappears before the incoming text rises into place. The four paragraphs stay in document order and remain available to assistive technology without repeated announcements.

Base the fit and reserved height on the compact header at rest so its transition cannot move downstream destinations during smooth scrolling. If the two-column panel cannot fit, motion is reduced, or the user is pinch-zoomed, keep the paragraphs in normal flow. The enhancement does not intercept scrolling or change the site's navigation or localization APIs.
