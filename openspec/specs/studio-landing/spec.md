# Studio Landing Specification

## Purpose

Give potential investors and players a public introduction to Panetone Studios, its artistic purpose, and its current game, HexaBit, and a way to contact the studio.

## Requirements

### Requirement: Studio-first introduction
The homepage SHALL introduce Panetone Studios as an independent game development studio that makes games as a form of artistic expression. The hero SHALL focus on the studio rather than on HexaBit and show the name and description alongside the existing placeholder artwork.

#### Scenario: A visitor opens the homepage
- **WHEN** a visitor loads `/` at the top of the page
- **THEN** the hero shows the studio name and description on the left and the artwork on the right, stacking the artwork after the text on narrow screens
- **AND** the introduction appears before the HexaBit spotlight

### Requirement: Hex spotlight
The homepage SHALL present HexaBit as the studio's current game after the hero. Visitors SHALL be able to reach it by ordinary scrolling without waiting for motion or interacting with a widget. The existing `/#hex` destination SHALL remain valid.

#### Scenario: A visitor scrolls past the introduction
- **WHEN** a visitor scrolls beyond the hero
- **THEN** the next project section identifies HexaBit as the studio's current game, with the localized current work strip immediately above it

#### Scenario: No public game media is available
- **WHEN** the studio has not supplied approved public media for HexaBit
- **THEN** the spotlight still identifies the game without broken embeds or fabricated game footage

### Requirement: About the studio
The homepage SHALL include an About section explaining why Panetone Studios exists.

#### Scenario: A visitor reads About
- **WHEN** a visitor reaches the About section
- **THEN** they can read about the studio's motivation to create art through games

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
The site SHALL provide header navigation to key homepage sections and a footer sitemap linking to the site's published routes and key homepage sections. The shared header SHALL remain fixed as one continuous bar, transparent at zero scroll and cyan above zero scroll. Its home link SHALL display the supplied studio logo at 50px tall without a separate visible wordmark and have an accessible name.

#### Scenario: A visitor follows a section link
- **WHEN** a visitor activates the HexaBit or About link in the header or footer, including from `/design`
- **THEN** the link takes them to the corresponding section on `/` using smooth scrolling unless reduced motion is enabled
- **AND** the section starts below the fixed header and receives focus

#### Scenario: A visitor activates the Contact call to action
- **WHEN** a visitor activates the styled Contact link in the header
- **THEN** the footer contact information on the current route scrolls into view and receives focus

#### Scenario: A visitor navigates by keyboard
- **WHEN** a visitor tabs through the header and footer
- **THEN** they can identify the focused link and activate it without a pointer

#### Scenario: A visitor scrolls away from and back to the top
- **WHEN** a visitor scrolls down from the top of `/` or `/design`
- **THEN** the header remains pinned as its background transitions to cyan and yellow, magenta, and ink rules reveal from left to right with staggered starts
- **AND** the background returns to transparent and the rules collapse when the visitor returns to the top
- **AND** the background and rules change immediately when reduced motion is enabled

### Requirement: CMYK identity
The homepage SHALL use cyan, magenta, yellow, and black as its core visual palette while maintaining WCAG AA text contrast.

#### Scenario: A visitor reads content over colored surfaces
- **WHEN** the homepage is viewed at mobile or desktop widths
- **THEN** the CMYK identity is visible and text remains legible against its background

### Requirement: Decorative SVG motion
The homepage SHALL include decorative SVG animation that does not gate access to content and has a static alternative for reduced motion.

#### Scenario: A visitor prefers reduced motion
- **WHEN** the homepage is loaded with reduced motion enabled
- **THEN** the decorative SVG is static and all content and navigation remain available

#### Scenario: Motion is allowed
- **WHEN** the homepage is loaded without a reduced-motion preference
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
The footer information SHALL contain Site, Projects, and an email-only Contact column in that reading order. Site and Projects SHALL be left-aligned, with 1.5rem magenta headings and 1rem ink Inter links. Contact SHALL display the selectable email in magenta at 2rem, right-aligned on wide screens. The information section SHALL stack on narrow screens.

#### Scenario: A visitor browses the project list
- **WHEN** a visitor reads the Projects column
- **THEN** HexaBit, ATHID, and Zumbizim are shown in that order with their brand capitalization
- **AND** the links target `/#hex`, `/#athid`, and `/#zumbizim` respectively
- **AND** ATHID and Zumbizim reserve future anchors without claiming their sections already exist

#### Scenario: A visitor uses Site from the design route
- **WHEN** a visitor reads Site on `/design`
- **THEN** its four links are Back to the top, About us, Our Manifesto, and Design System, in that order
- **AND** they target `/design`, `/#about`, `/#manifesto`, and `/design` respectively, with a decorative linking arrow on Design System
- **AND** navigation to existing sections preserves focus, fixed-header offset, and reduced-motion behavior
- **AND** manifesto remains a future anchor until its section is implemented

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

### Requirement: Tactile action buttons
Shared action buttons SHALL use a raised edge that visibly depresses while an enabled button is pressed and restores on release. Buttons SHALL retain visible keyboard focus and their existing actions.

#### Scenario: A visitor presses an enabled button
- **WHEN** a visitor presses and releases a shared action button with a pointer or keyboard
- **THEN** the edge visibly compresses and returns to its raised appearance without shifting surrounding content
