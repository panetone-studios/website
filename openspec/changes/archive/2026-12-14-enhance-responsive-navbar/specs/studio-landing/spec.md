# Spec Delta

## MODIFIED Requirements

### Requirement: Site navigation
The site SHALL share one fixed header across `/` and `/design` and retain a footer sitemap to published routes and homepage sections. The header SHALL be transparent with ink text at zero scroll and deep cyan with paper text and icons above zero scroll. Its accessibly named home link SHALL show the supplied studio logo without a separate visible wordmark, at 128px tall at the top and 50px when scrolled at default text sizing.

#### Scenario: A visitor follows a section link
- **WHEN** a visitor activates a HexaBit, ATHID, Zumbizim, About us, or Our Manifesto link in the header or footer, including from `/design`
- **THEN** the link takes them to the corresponding section on `/` using smooth scrolling unless reduced motion is enabled
- **AND** the section starts below the fixed header and receives focus

#### Scenario: A visitor activates the Contact call to action
- **WHEN** a visitor activates the Contact link in the header
- **THEN** the footer contact information on the current route scrolls into view and receives focus
- **AND** Contact uses Inter and retains link semantics without button styling or a surrounding button

#### Scenario: A visitor navigates by keyboard
- **WHEN** a visitor tabs through the header and footer
- **THEN** they can identify the focused control and activate it without a pointer
- **AND** closed navigation disclosures do not add hidden links to the tab order

#### Scenario: A visitor scrolls away from and back to the top
- **WHEN** a visitor scrolls down from zero scroll on `/` or `/design`
- **THEN** the header remains pinned as its background transitions to deep cyan and its logo and vertical padding visibly shrink together
- **AND** yellow, magenta, and ink rules reveal from left to right in that order, with each rule finishing before the next starts
- **AND** the background returns to transparent, the logo and padding expand, and the rules collapse when the visitor returns to the top
- **AND** background, logo, padding, and rules change immediately when reduced motion is enabled

#### Scenario: A visitor opens the application at zero scroll
- **WHEN** a visitor opens `/` or `/design` with the scroll position at zero
- **THEN** the header starts transparent with ink text, the expanded 128px logo, and generous vertical padding
- **AND** desktop navigation presents localized Projects, About us, Our Manifesto, Contact, and the language control in that order

#### Scenario: A visitor scrolls by one pixel
- **WHEN** the scroll position changes from zero to one pixel
- **THEN** the compact header state is selected without an additional scroll threshold
- **AND** the document's reserved header space remains stable so shrinking does not cause a scroll jump or repeated state switching

### Requirement: Footer information columns
The footer information SHALL contain Site, Projects, and an email-only Contact column in that reading order. Site and Projects SHALL be left-aligned, with 1.5rem magenta headings and 1rem ink Inter links. Contact SHALL display the selectable email in magenta at 2rem, right-aligned on wide screens. The information section SHALL stack on narrow screens.

#### Scenario: A visitor browses the project list
- **WHEN** a visitor reads the Projects column
- **THEN** HexaBit, ATHID, and Zumbizim are shown in that order with their brand capitalization
- **AND** the links target `/#hex`, `/#athid`, and `/#zumbizim` respectively
- **AND** ATHID and Zumbizim reach existing, explicitly upcoming-project placeholder sections rather than nonexistent future anchors

#### Scenario: A visitor uses Site from the design route
- **WHEN** a visitor reads Site on `/design`
- **THEN** its four links are Back to the top, About us, Our Manifesto, and Design System, in that order
- **AND** they target `/design`, `/#about`, `/#manifesto`, and `/design` respectively, with a decorative linking arrow on Design System
- **AND** section navigation preserves focus, fixed-header offset, and reduced-motion behavior
- **AND** Our Manifesto reaches an existing section that identifies its text as a placeholder

#### Scenario: A visitor reads the contact column
- **WHEN** a visitor reads the Contact column
- **THEN** the studio email and its separate copy action are available
- **AND** the footer does not display a placeholder phone or Instagram link

#### Scenario: A visitor switches the footer language
- **WHEN** a visitor switches between English and Brazilian Portuguese
- **THEN** the game introduction, column headings, site links, copy control feedback, and developer-credit wording use the selected language
- **AND** project names, contact values, destinations, copyright text, bite counts, colors, and sound preference remain unchanged

#### Scenario: A visitor hovers or focuses an information link
- **WHEN** a visitor hovers or keyboard-focuses a Site or Projects link
- **THEN** its text turns cyan and a cyan underline reveals from left to right
- **AND** the reveal skips animation with reduced motion and keyboard focus remains visibly outlined

#### Scenario: A visitor scans information spacing
- **WHEN** the information section is displayed on a wide screen
- **THEN** it uses 2rem inline insets within the page container and 1.5rem start/3rem end block padding
- **AND** headings and lists are separated by 1rem, with 0.5rem gaps between list items
- **AND** narrow layouts can reduce the additional inline inset to preserve readable content and controls

## ADDED Requirements

### Requirement: Project navigation disclosure
The header SHALL provide a Projects disclosure with a down chevron and ordinary links matching the footer's project names, order, and destinations. Activating its label or chevron SHALL toggle the list. Disclosure operation SHALL NOT itself navigate or select a project value.

#### Scenario: A visitor opens Projects
- **WHEN** a visitor activates the Projects label or its chevron
- **THEN** the list exposes HexaBit, ATHID, and Zumbizim with their matching landing-page destinations
- **AND** the chevron indicates the expanded state

#### Scenario: A visitor uses Projects by keyboard
- **WHEN** a visitor focuses Projects and presses an arrow key
- **THEN** the list opens and arrow navigation can reach all three links
- **AND** ordinary Tab navigation remains usable

#### Scenario: A visitor dismisses Projects
- **WHEN** a visitor presses Escape while Projects is open
- **THEN** the list closes and focus returns to its trigger
- **AND** no navigation occurs

#### Scenario: A visitor leaves the Projects disclosure
- **WHEN** a visitor clicks outside the open disclosure or moves keyboard focus outside it
- **THEN** the list closes without selecting a destination

#### Scenario: A visitor follows a project link more than once
- **WHEN** a visitor activates a project link, including a destination already in the URL
- **THEN** its landing-page section receives focus and scrolls into view below the fixed header
- **AND** the project list closes

### Requirement: Responsive mobile navigation
On narrow screens the header SHALL replace inline navigation with a non-modal dropdown panel controlled by a hamburger/close toggle. The toggle SHALL expose a localized accessible name, expanded state, and a touch target of at least 44 by 44 CSS pixels. The panel SHALL retain the desktop destinations and language control without horizontal overflow or a modal focus trap.

#### Scenario: A visitor opens and closes navigation on a phone
- **WHEN** a visitor activates the hamburger toggle
- **THEN** the panel opens and the toggle becomes a close control
- **AND** activating the close control hides the panel and removes its hidden links from keyboard navigation

#### Scenario: A visitor dismisses mobile navigation by keyboard
- **WHEN** the mobile panel is open and a visitor presses Escape outside an active nested disclosure
- **THEN** the panel closes and focus returns to the toggle
- **AND** Escape in an open nested disclosure dismisses that disclosure first

#### Scenario: A visitor navigates from the mobile panel
- **WHEN** a visitor activates a section or Contact link inside the panel
- **THEN** the panel closes and the destination receives focus through the normal route/anchor behavior

#### Scenario: Expanded content exceeds the available mobile height
- **WHEN** the panel contains expanded project links or text is enlarged to 200 percent
- **THEN** controls remain in a vertical layout and the panel can scroll within the available viewport height
- **AND** all navigation and language controls remain reachable without horizontal page overflow

#### Scenario: A visitor widens the viewport
- **WHEN** the viewport has sufficient room for inline navigation after using the mobile menu
- **THEN** the header displays its inline controls and clears the mobile panel's open state

### Requirement: Header label sizing
Header labels and the language trigger SHALL size to their currently visible text and intentional icons, gaps, or control padding. Inactive translations and sparkle decoration SHALL NOT reserve extra width. Locale changes SHALL allow natural reflow rather than preserve the longest translation's width. Navigation underlines SHALL follow the visible control width.

#### Scenario: A visitor switches to a shorter translation
- **WHEN** a visitor changes the header language and a label becomes shorter
- **THEN** that label occupies its natural content width without empty space from the previous or a hidden translation
- **AND** the header remains usable at narrow and desktop widths

#### Scenario: A sparkle reaches the edge of Contact
- **WHEN** a decorative star appears at the edge of the Contact label
- **THEN** the text, underline, neighboring controls, and page width do not shift or gain scrollable overflow

### Requirement: Upcoming project and manifesto destinations
The landing page SHALL provide focusable `/#athid`, `/#zumbizim`, and `/#manifesto` sections with headings and minimal localized placeholder copy. Their presentation SHALL reuse the project spotlight's split layout and shared section styles without fabricating final project media or manifesto claims. Existing hero, HexaBit, and About content SHALL remain available.

#### Scenario: A visitor follows an unpublished project destination
- **WHEN** a visitor follows ATHID or Zumbizim from either route's header or footer
- **THEN** the corresponding landing-page section exists, names the project, and explains that more information is coming

#### Scenario: A visitor follows Our Manifesto
- **WHEN** a visitor follows the manifesto link from either route's header or footer
- **THEN** the landing page focuses a manifesto section with localized placeholder wording rather than leaving the link unresolved

### Requirement: Bounded Contact star decoration
At zero scroll, Contact SHALL show three staggered decorative stars that grow, rotate, shrink, and reappear at changing positions without animating the text color. Each burst SHALL last at most five seconds, then hide the stars. Scrolling above zero SHALL cancel the burst; returning to zero SHALL start a fresh burst. Stars SHALL NOT intercept input, add announcements, or require a pause control.

#### Scenario: A visitor remains at the top
- **WHEN** Contact becomes visible at zero scroll with motion allowed
- **THEN** its star twinkles begin and stop automatically within five seconds
- **AND** staying at the top after expiry does not restart the burst
- **AND** Contact retains its ordinary text color and hover/focus behavior

#### Scenario: A visitor scrolls away and returns
- **WHEN** a visitor scrolls above zero during or after a burst and then returns to zero
- **THEN** scrolling away immediately hides the stars and stops their motion
- **AND** returning to zero allows a fresh burst of at most five seconds

#### Scenario: Contact is hidden in the mobile menu
- **WHEN** a visitor opens the mobile menu at zero scroll and Contact becomes visible for the first time on that top-of-page visit
- **THEN** the five-second deadline starts when Contact becomes visible, not while its panel is hidden
- **AND** closing and reopening the panel does not extend that deadline

#### Scenario: A visitor prefers reduced motion
- **WHEN** reduced motion is enabled before loading the header or during a burst
- **THEN** the star animations are absent or stop immediately
- **AND** static stars can remain visible at zero scroll without changing text color or blocking Contact

### Requirement: Scrolled header color and interaction
The scrolled header SHALL use a header-specific deep cyan (`#08779d`) with paper (`#fff9eb`) text and interface icons, meeting a contrast ratio of at least 4.5:1 for its normal, hover, and keyboard-focus text states. Scrolled hover and focus SHALL retain paper text and reveal a paper underline. The global cyan accent SHALL remain unchanged; the transparent state SHALL retain cyan hover/focus styling.

#### Scenario: A visitor reads the compact header
- **WHEN** a visitor scrolls above zero on either route
- **THEN** the header uses deep cyan and paper rather than the original bright-cyan/paper pair
- **AND** header navigation text and icons remain distinguishable against the surface

#### Scenario: A visitor hovers or focuses a scrolled navigation link
- **WHEN** a visitor hovers or keyboard-focuses a link over the deep-cyan header
- **THEN** its text stays paper-colored and a paper underline appears from left to right
- **AND** keyboard focus remains visibly outlined and reduced motion skips the reveal animation

#### Scenario: A visitor views the rest of the palette
- **WHEN** the header switches to deep cyan
- **THEN** the rest of the site's shared cyan accent remains `#1f99cb`
- **AND** the header's yellow, magenta, and ink rules retain their existing colors
