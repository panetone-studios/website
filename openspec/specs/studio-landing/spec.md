# Studio Landing Specification

## Purpose

Give potential investors and players a public introduction to Panetone Studios, its artistic purpose, and its current game, HexaBit, and a way to contact the studio.

## Requirements

### Requirement: Studio-first introduction
The homepage hero SHALL announce the launch of Panetone Studios with the studio name, a localized welcome paragraph, and the founders-and-mascot illustration.

#### Scenario: A visitor opens the homepage
- **WHEN** a visitor loads `/` at the top of the page
- **THEN** the hero shows the studio name and description on the left and the artwork on the right, stacking the artwork after the text on narrow screens
- **AND** the introduction appears before the HexaBit spotlight

#### Scenario: A visitor reads the hero in English
- **WHEN** English is selected
- **THEN** the hero displays “We're officially on air! A new studio, endless possibilities. Welcome!”

### Requirement: Hex spotlight
The homepage SHALL present HexaBit as the studio's current game after the hero. Visitors SHALL be able to reach it by ordinary scrolling without waiting for motion or interacting with a widget. The existing `/#hex` destination SHALL remain valid.

#### Scenario: A visitor scrolls past the introduction
- **WHEN** a visitor scrolls beyond the hero
- **THEN** the next project section identifies HexaBit as the studio's current game, with the localized current work strip immediately above it

#### Scenario: No public game media is available
- **WHEN** the studio has not supplied approved public media for HexaBit
- **THEN** the spotlight still identifies the game without broken embeds or fabricated game footage

### Requirement: About the studio
The homepage SHALL place a full-width yellow About section with ink text immediately after the hero and before the Manifesto. It SHALL present one localized level-two welcome heading and one localized paragraph about the Brazilian indie studio and what drives it. The focusable `/#about` destination SHALL remain valid for direct links and existing header and footer navigation.

#### Scenario: A visitor reads About
- **WHEN** a visitor reaches About with English selected
- **THEN** the heading reads “Hi! Welcome to Panetone Studios!”
- **AND** the paragraph reads “Panetone Studios is a Brazilian indie game company driven by curiosity, creativity, and the passion for what we do.”

#### Scenario: A visitor changes the language in About
- **WHEN** a visitor switches between English and Brazilian Portuguese at `/#about`
- **THEN** the heading and paragraph update in place without changing the URL or replaying section navigation or the reveal

#### Scenario: A visitor reads at different widths
- **WHEN** a visitor views About with room for two columns
- **THEN** the heading is on the left and the paragraph on the right, aligned to the shared gutters and using the shared section padding

#### Scenario: A visitor reads About on a narrow screen
- **WHEN** the available width calls for a single column
- **THEN** the heading stacks above the paragraph without clipping or horizontal overflow

### Requirement: About title reveal and reading hold
With motion enabled, the About heading SHALL reveal once per homepage visit when it first becomes visible below the fixed header, with its letters rising and settling in a short stagger. On wide, tall-enough layouts the copy SHALL briefly stick below the fixed header during ordinary scrolling, then release before the Manifesto. The paragraph SHALL remain readable throughout. Neither effect SHALL delay access to the copy, take over scrolling, or obstruct keyboard focus.

#### Scenario: A visitor scrolls through About
- **WHEN** a visitor scrolls into About with motion enabled and both columns fit below the fixed header
- **THEN** the heading settles from a short, staggered letter reveal into its stable reading position while the paragraph remains still within its column
- **AND** continued scrolling releases the sticky copy and reaches the Manifesto without waiting for the reveal or interacting with a control
- **AND** scrolling back into About on the same homepage visit does not replay the reveal

#### Scenario: The fixed header covers the About heading
- **WHEN** the heading is inside the viewport but entirely behind the fixed header
- **THEN** the reveal waits until the heading is visible below the header

#### Scenario: A visitor needs a static or space-constrained layout
- **WHEN** the visitor enables reduced motion
- **THEN** About has neither a split-text reveal nor a sticky hold

#### Scenario: The panel cannot stick without covering copy
- **WHEN** the layout stacks or the copy cannot fit below the fixed header, including when text is enlarged
- **THEN** the copy scrolls normally without sticky pinning and both blocks remain reachable

#### Scenario: A visitor jumps directly to About
- **WHEN** a visitor opens `/#about` directly or follows an About link from either route
- **THEN** the About section starts below the fixed header and receives focus, with the paragraph and accessible heading available immediately

### Requirement: Direct studio email
The shared footer SHALL display the studio-approved public email address as selectable text and a clickable email link. A separate, accessibly named copy control at the end of the address SHALL copy the displayed address and announce success only after copying succeeds. If copying is unavailable or fails, the footer SHALL announce the failure and retain manual selection and the email link.

#### Scenario: A visitor wants to use webmail instead
- **WHEN** a visitor reaches the footer
- **THEN** they can copy the displayed address and use it in their chosen email service

#### Scenario: A visitor activates the email copy control
- **WHEN** a visitor activates the adjacent copy control by pointer or keyboard and clipboard writing succeeds
- **THEN** the clipboard contains exactly the displayed studio email address
- **AND** localized success feedback is visible and announced without navigating or moving focus

#### Scenario: Clipboard access is unavailable or denied
- **WHEN** a visitor activates the copy control and clipboard writing is unsupported or rejected
- **THEN** localized feedback explains that the address can be selected and copied manually
- **AND** the footer does not announce success, navigate, or lose the email link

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

### Requirement: CMYK identity
The homepage SHALL use cyan, magenta, yellow, and black as its core visual palette while maintaining WCAG AA text contrast.

#### Scenario: A visitor reads content over colored surfaces
- **WHEN** the homepage is viewed at mobile or desktop widths
- **THEN** the CMYK identity is visible and text remains legible against its background

### Requirement: Decorative SVG motion
The static homepage illustration SHALL NOT require motion to display. The decorative SVG specimen on `/design` SHALL animate without gating access to content and SHALL stay static with reduced motion.

#### Scenario: A visitor prefers reduced motion
- **WHEN** the design reference is loaded with reduced motion enabled
- **THEN** the decorative SVG is static and all content and navigation remain available

#### Scenario: Motion is allowed
- **WHEN** the design reference is loaded without a reduced-motion preference
- **THEN** the SVG animates without blocking reading, scrolling, or navigation

### Requirement: Current work strip
The homepage SHALL place a horizontal strip immediately above the HexaBit spotlight. It SHALL display the repeated current-work status in the selected language, with no separate label or playback controls. It SHALL loop to the left when it comes into view, with each cycle lasting less than five seconds. It SHALL remain static when reduced motion is enabled.

#### Scenario: A visitor views the current project status
- **WHEN** a visitor sees the strip for the first time with motion enabled
- **THEN** the repeated status text continuously loops to the left like an LED display

#### Scenario: A visitor prefers reduced motion for the ticker
- **WHEN** reduced motion is enabled
- **THEN** the repeated status text stays visible without scrolling

#### Scenario: A visitor changes the language
- **WHEN** a visitor switches between English and Brazilian Portuguese
- **THEN** the strip updates between “IN PROGRESS” and “EM ANDAMENTO” in place
- **AND** assistive technology receives the localized status once rather than repeated copies

### Requirement: Footer identity
The shared footer SHALL use a paper surface without a magenta top edge and present the game first, information second, and copyright last on both `/` and `/design`. It SHALL reserve game space independently of the information and closing row. Navigation, contact details, and scrolling SHALL remain usable without game overlap. Nonzero design dimensions and colors SHALL use reusable tokens.

#### Scenario: The footer has room for two columns
- **WHEN** a visitor reaches the footer on a wide screen
- **THEN** the full-width game section comes first
- **AND** below the separator, Site and Projects are grouped toward the left and Contact is positioned at the right
- **AND** the paper closing row follows the information section with its own top border and padding
- **AND** game, separator, and copyright content follow shared page gutters, using 5rem gutters at laptop/desktop widths

#### Scenario: The footer has limited horizontal space
- **WHEN** a visitor reaches the footer on a narrow screen, including a 320 CSS pixel viewport or a landscape phone
- **THEN** the game precedes the separator and vertically stacked Site, Projects, and Contact columns
- **AND** the closing row follows them without clipped text, horizontal page overflow, blocked scrolling, or overlapping controls

#### Scenario: A visitor consumes all panetones
- **WHEN** a visitor removes every game piece
- **THEN** the game section retains its reserved height and the information and closing row do not shift

### Requirement: Footer logo gravity drop
The shared footer SHALL stage five whole logos in a staggered stack and release them once per game into a gravity drop bounded by the dedicated game section. Logos SHALL NOT enter the information or copyright sections. Release SHALL occur when the game section is fully visible below the fixed header, or when its bottom is visible if it cannot fit in the usable viewport, independently of the rest of the footer.

#### Scenario: A footer that fits is partially visible
- **WHEN** motion is enabled and only part of a game section that fits below the fixed header is visible
- **THEN** the logos hold their starting positions
- **AND** they visibly bounce and tumble into a pile when the whole game section first becomes visible, without waiting for the information or copyright sections

#### Scenario: The footer is taller than the usable viewport
- **WHEN** motion is enabled and the bottom of an oversized game section first enters the usable viewport
- **THEN** the logos drop and settle without requiring the top of the game section to be visible at the same time

#### Scenario: A visitor prefers reduced motion
- **WHEN** the visitor uses the footer with reduced motion enabled
- **THEN** the logos remain still and can still be bitten and removed without animated movement

#### Scenario: A visitor resizes the game
- **WHEN** a visitor resizes the viewport or rotates a phone after the logos are released
- **THEN** the logos remain playable within the game section and do not overlap the information or closing row
- **AND** resizing does not reset bites or replay the initial release

### Requirement: Mouse nudges in the footer logo pile
After gravity releases, a moving mouse pointer SHALL nudge a logo it passes through in the direction of the sweep and can spin it. The motion SHALL stay within the play area and SHALL NOT take bites.

#### Scenario: A visitor sweeps across a released logo
- **WHEN** a visitor moves a mouse pointer across a released logo with motion enabled
- **THEN** the logo responds to the sweep and can bump its neighbors, even if the pile had settled
- **AND** parking the mouse does not keep pushing the logo
- **AND** clicking the logo still takes exactly one bite

#### Scenario: A visitor prefers reduced motion or uses touch
- **WHEN** reduced motion is enabled or the pointer is a touch contact
- **THEN** the pointer does not nudge the logos
- **AND** bite controls remain usable

### Requirement: Shuffled footer logo colors
Each new game SHALL shuffle two cyan, two magenta, and one yellow logo. The assigned color SHALL replace all dark artwork at every bite stage, not merely tint the light wrapper. The header logo SHALL remain unchanged.

#### Scenario: A visitor takes multiple bites from a colored logo
- **WHEN** a visitor bites a footer logo
- **THEN** its assigned color stays the same through each remaining bite stage
- **AND** all originally dark details retain that color while light cutouts show the paper surface

#### Scenario: A visitor starts a new game
- **WHEN** a new footer game is created
- **THEN** its five pieces contain two cyan, two magenta, and one yellow assignment in shuffled order
- **AND** no footer piece uses ink as its assigned artwork color

### Requirement: Bite sound and mute control
The footer SHALL play one short crunch on each registered bite when sound is enabled and SHALL offer a mute control. Audio SHALL NOT play on load, pointer movement, or collisions. Bites SHALL remain usable without browser audio.

#### Scenario: A visitor bites a muted logo
- **WHEN** a visitor mutes bite sound and activates a logo
- **THEN** the bite still registers and no sound plays

### Requirement: Independent footer logo bites
Each footer logo SHALL respond to click, tap, and keyboard activation. Each activation SHALL take one bite from only the chosen logo. Its fourth bite SHALL remove it. The remaining logos SHALL stay playable.

#### Scenario: A visitor repeatedly activates one logo
- **WHEN** a visitor activates a whole logo three times
- **THEN** it shows the one-bite studio artwork, then the two-bite artwork, then the three-bite artwork
- **AND** no other logo changes its bite count

#### Scenario: A visitor takes the fourth bite
- **WHEN** a visitor activates a three-bite logo
- **THEN** that logo disappears and is no longer interactive
- **AND** with motion enabled and gravity released, any logos supported by it can fall and resettle
- **AND** removing the logo does not resize the footer or interrupt access to its links

#### Scenario: A focused logo is removed
- **WHEN** a visitor takes the fourth bite while that logo has keyboard focus
- **THEN** focus moves to a remaining logo, or to the game region if none remain

### Requirement: Copyright strip
The footer SHALL end with a paper closing row using secondary text at 0.875rem, a 1px top border in ink at 25% opacity, and 1.5rem start/2rem end block padding. It SHALL retain “© 2026 Panetone Studios” and include a developer credit linking to `https://github.com/erneani`. In English, the credit SHALL read “Made with ❤️ by Er9”, using a heart emoji rather than a literal `<3`.

#### Scenario: A visitor reaches the end of the page
- **WHEN** a visitor reaches the footer's closing row on a wide screen
- **THEN** the copyright is aligned left and the developer credit is aligned right within the shared page gutters
- **AND** the flex row uses space-between distribution and centered cross-axis alignment, separated from the information section by its top border

#### Scenario: A visitor follows the developer credit
- **WHEN** a visitor activates the developer credit by pointer or keyboard
- **THEN** the link navigates to `https://github.com/erneani`

#### Scenario: A visitor views the closing row on a phone
- **WHEN** the screen cannot accommodate both closing items side by side
- **THEN** copyright precedes the credit in a readable vertical stack without overflow
- **AND** the copyright wording and year remain unchanged

### Requirement: Footer game introduction and scale
The game section SHALL show “Take a bite!” at its top-left, accenting “bite” in cyan, with “It’s free” below in ink at 75% opacity. Desktop heading/subtitle sizes SHALL be 4rem/2rem with 4rem start padding. It SHALL reserve clear play space independently of the introduction. Panetones SHALL use the approved enlarged scale while fitting the available game area.

#### Scenario: A visitor reaches the English game section
- **WHEN** the footer game section is visible with English selected
- **THEN** the heading and subtitle appear at the top-left within the footer gutters, independently of moving logos
- **AND** larger panetones and clear space for their drop are visible

#### Scenario: A visitor uses the game on a phone
- **WHEN** a visitor uses the game at a 320 CSS pixel viewport
- **THEN** the introduction, launch stack, and sound control remain readable and reachable without horizontal overflow
- **AND** pieces remain usable by touch and keyboard without obscuring the introduction or sound control
- **AND** the heading uses the responsive 3rem size and game start padding reduces to 2rem on narrow screens

#### Scenario: A visitor views enlarged pieces or zooms text
- **WHEN** the game is viewed at a supported viewport or with 200% text sizing
- **THEN** its logo sizing uses the 25% enlargement from the initial redesign, subject to a responsive width cap
- **AND** the launch stack stays within the play area without page overflow

### Requirement: Footer information separator
The footer SHALL separate its game and information sections with exactly three static stacked div stripes in cyan, magenta, and yellow order. Each stripe SHALL be 0.3125rem high. The separator SHALL align with the shared page gutters, without block padding, rather than extend to viewport edges.

#### Scenario: A visitor scans the footer sections
- **WHEN** a visitor scrolls from the game to the information section on desktop or phone
- **THEN** the three colored stripes visually divide the sections and align with their content gutters
- **AND** the decorative rules do not add focus targets or redundant announcements

### Requirement: Footer information columns
The footer information SHALL contain Site, Projects, and Contact in that reading order. Site and Projects SHALL be left-aligned, with 1.5rem magenta headings and 1rem ink Inter links. Contact SHALL display the selectable email in magenta at 2rem and the localized Instagram link at the bottom in the same style as the Site and Projects links. Contact SHALL remain right-aligned on wide screens. The information section SHALL stack on narrow screens.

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
- **AND** Our Manifesto reaches the localized Manifesto section

#### Scenario: A visitor reads the contact column
- **WHEN** a visitor reads the Contact column
- **THEN** the studio email and its separate copy action are available
- **AND** the footer links to the studio's @panetonestudios Instagram profile without displaying a placeholder phone number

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

### Requirement: Tactile action buttons
Shared action buttons SHALL use a raised edge that visibly depresses while an enabled button is pressed and restores on release. Buttons SHALL retain visible keyboard focus and their existing actions.

#### Scenario: A visitor presses an enabled button
- **WHEN** a visitor presses and releases a shared action button with a pointer or keyboard
- **THEN** the edge visibly compresses and returns to its raised appearance without shifting surrounding content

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

### Requirement: Upcoming project destinations
The landing page SHALL provide focusable `/#athid` and `/#zumbizim` sections with headings and minimal localized placeholder copy. Their presentation SHALL reuse the project spotlight's split layout and shared section styles without fabricating final project media.

#### Scenario: A visitor follows an unpublished project destination
- **WHEN** a visitor follows ATHID or Zumbizim from either route's header or footer
- **THEN** the corresponding landing-page section exists, names the project, and explains that more information is coming

### Requirement: The studio manifesto
The landing page SHALL place a full-width magenta Manifesto section with ink text immediately after About and before HexaBit. It SHALL provide a focusable `/#manifesto` destination with one large localized heading and four editorial passages, using the supplied Brazilian Portuguese and a faithful English translation.

#### Scenario: A visitor follows Our Manifesto
- **WHEN** a visitor follows the manifesto link from either route's header or footer
- **THEN** the landing page focuses the manifesto section and starts at the first passage

#### Scenario: A visitor scrolls through the manifesto
- **WHEN** motion is enabled and the two-column panel fits below the fixed header
- **THEN** the heading holds on the left and ordinary scrolling reveals the passages one at a time in the right column
- **AND** scrolling upward reverses the sequence and scrolling past the closing passage releases the panel before HexaBit
- **AND** all four passages remain in the accessibility reading order without live announcements

#### Scenario: A visitor needs a static or space-constrained layout
- **WHEN** motion is reduced or the sticky layout would not comfortably fit
- **THEN** all four passages appear in normal flow in their original order, without a sticky hold or reveal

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

### Requirement: Founder introduction
The homepage SHALL present a paper section between the Manifesto and HexaBit that introduces Malu Fernandes followed by Eduardo Régis. It SHALL show a localized section heading, each founder's name and role as nested headings, the supplied biography as a paragraph, a portrait, and a list of responsibility tags under the biography. Names and portraits SHALL remain associated with the same founders in both languages.

#### Scenario: A visitor reads the profiles in Brazilian Portuguese
- **WHEN** the section is viewed in `pt-BR`
- **THEN** the section is titled “Por trás da Panetone”
- **AND** Malu Fernandes appears first as “Artista e diretora criativa” with `malu.jpg` and Eduardo Régis follows as “Desenvolvedor mobile e game designer” with `dudu.jpeg`
- **AND** both supplied biographies and the matching responsibility tags are visible in reading order, with ink text on cyan, magenta, and yellow tags in that order for each founder

#### Scenario: A visitor switches to English
- **WHEN** the visitor changes the language to English
- **THEN** the section title, roles, biographies, and tags update in place without changing the founders' names, portraits, or order

### Requirement: Founder portrait handoff
When the two-column layout has enough room and motion is enabled, the section SHALL keep the biographies in normal flow and place both portraits in a shared sticky stage below the fixed header. The stage SHALL reveal the first portrait and give the names and biography paragraphs a brief Manifesto-inspired entrance without delaying reading.

#### Scenario: A visitor scrolls down or back up through both profiles
- **WHEN** the visitor reads Malu's profile and scrolls until Eduardo's entire profile, including its responsibility tags, is in view
- **THEN** the portrait remains in view while space permits, shows Malu while Eduardo's profile is only partially entering, and crossfades to Eduardo when the whole profile is visible
- **AND** the rounded, bordered frame tilts from left for Malu to right for Eduardo as the rounded, bordered photos crossfade
- **AND** scrolling upward across the same point returns the stage and its leftward tilt to Malu
- **AND** the stage releases at the end of the section without changing text layout, intercepting scroll, or covering the next section

#### Scenario: Eduardo's profile is too tall to fit in the reading area
- **WHEN** the reading area cannot show Eduardo's whole profile at once but the portrait can still stick
- **THEN** the portrait crossfades when the top of Eduardo's profile reaches the portrait's sticky top edge

#### Scenario: Sticky motion cannot be used comfortably
- **WHEN** the viewport is narrow or too short below the fixed header, reduced motion is enabled, or the scroll enhancement is unavailable
- **THEN** each profile shows its name, role, portrait, biography, and tags in a static stack in that order
- **AND** no clipping or horizontal overflow prevents reading either profile
