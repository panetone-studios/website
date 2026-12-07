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
The fixed header and shared footer SHALL display the full studio-approved public email address. The header address SHALL appear as plain text and copy on activation. The footer address SHALL remain selectable and link to a `mailto:` destination.

#### Scenario: A visitor wants to use webmail instead
- **WHEN** a visitor reaches the footer
- **THEN** they can copy the displayed address and use it in their chosen email service

#### Scenario: A visitor activates the header email
- **WHEN** a visitor activates the header email text by pointer or keyboard on `/` or `/design`
- **THEN** the address is copied and a localized confirmation is shown without changing the route or hash or moving focus
- **AND** if copying is unavailable, localized feedback directs the visitor to the footer address instead

#### Scenario: A visitor scrolls on a phone
- **WHEN** a visitor scrolls on either route, including at a 320 CSS pixel viewport
- **THEN** the full configured email address stays visible and readable without opening a menu, truncating the address, or causing horizontal scrolling

### Requirement: Site navigation
The shared header SHALL stay fixed and present the studio logo at left, key homepage links centered at wide widths, and email and language controls at right. The home link SHALL have an accessible name and show the supplied logo at 50px tall without a separate visible wordmark. On phones, the header SHALL hide section links without a menu. The footer sitemap SHALL keep links to the published routes and key homepage sections at all widths.

#### Scenario: A visitor follows a section link
- **WHEN** a visitor activates the HexaBit or About link in the wide header or the footer at any width, including from `/design`
- **THEN** the link takes them to the corresponding section on `/` using smooth scrolling unless reduced motion is enabled
- **AND** the section starts below the fixed header and receives focus

#### Scenario: A visitor activates the Contact call to action
- **WHEN** a visitor activates the email call to action in the header
- **THEN** the header performs the copy action without navigating to the footer

#### Scenario: A visitor follows a direct footer contact anchor
- **WHEN** a visitor opens `/#contact` or `/design#contact`
- **THEN** the footer contact section on that route remains an available anchor below the fixed header

#### Scenario: A visitor navigates by keyboard
- **WHEN** a visitor tabs through the header and footer
- **THEN** they can identify the focused link and activate it without a pointer
- **AND** on phones, the hidden header section links are not in the tab order and the footer's section links remain usable

#### Scenario: A visitor scrolls away from and back to the top
- **WHEN** a visitor scrolls down from the top of `/` or `/design` and then returns
- **THEN** the header remains fixed, with the full email address and language selector visible throughout

### Requirement: Separate header panels
The fixed header SHALL use three separate rounded panels at wide widths and two when navigation is hidden. Panels SHALL have no visible background or shadow at zero scroll. After scrolling, each panel SHALL turn cyan with a small magenta offset shadow. The gaps SHALL remain transparent. The navigation and email panels SHALL always show a thin ink border. The logo panel SHALL show its border only after scrolling.

#### Scenario: The header sits over contrasting page sections
- **WHEN** the page beneath the fixed header changes from a light surface to an ink surface or back
- **THEN** the cyan panels stay separate and their contents stay readable against their own surfaces
- **AND** at wide widths the navigation panel stays centered regardless of the widths of the side panels

#### Scenario: A visitor returns to the top
- **WHEN** scroll returns to zero
- **THEN** the cyan fills and magenta shadows disappear without shifting the controls

#### Scenario: A visitor crosses the scroll threshold
- **WHEN** a visitor scrolls away from or back to the top
- **THEN** the panel fills, shadows, and logo panel border fade in or out without fading the controls or the other borders
- **AND** with reduced motion, those changes are immediate

### Requirement: Header section-link underline
Visible header section links SHALL keep their natural capitalization and draw an ink stroke from left to right under the full text label on pointer hover or keyboard focus without shifting the layout. With reduced motion the full stroke SHALL appear immediately.

#### Scenario: A visitor hovers or focuses a header section link
- **WHEN** a visitor hovers over or tabs to HexaBit or About with motion enabled
- **THEN** the stroke grows from the left edge of the label to its right edge and does not move neighboring content
- **AND** the stroke clears when the link is neither hovered nor keyboard-focused
- **AND** keyboard focus retains its visible focus outline

#### Scenario: A visitor prefers reduced motion
- **WHEN** a visitor hovers over or tabs to a header section link with reduced motion enabled
- **THEN** the complete stroke appears without animation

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
The shared footer SHALL use a yellow panel with a thin, straight magenta top edge. It SHALL sit between the preceding section and the copyright strip without gaps or overlap. It SHALL reserve space for the footer logo game without obstructing navigation, contact information, or scrolling. The sitemap and contact details SHALL stay readable and interactive above moving logos.

#### Scenario: The footer has room for two columns
- **WHEN** a visitor reaches the footer on a wide screen
- **THEN** the vertical sitemap and contact information are side by side on the left, and the logo launch area and game controls are on the right

#### Scenario: The footer has limited horizontal space
- **WHEN** a visitor reaches the footer on a narrow screen
- **THEN** the sitemap and contact information stack above the logo launch area and game controls and remain fully usable

### Requirement: Footer logo gravity drop
The shared footer SHALL stage five whole logos in a staggered stack before releasing them into a gravity drop bounded by the yellow footer panel. The logos SHALL be able to travel underneath the footer content without entering other sections. It SHALL release them once per game when the yellow panel is fully visible, or when its bottom is visible if the panel cannot fit in the usable viewport.

#### Scenario: A footer that fits is partially visible
- **WHEN** motion is enabled and only part of a yellow footer that fits below the fixed header is visible
- **THEN** the logos hold their starting positions
- **AND** they visibly bounce and tumble before settling into a pile when the whole yellow panel first becomes visible, without waiting for the copyright strip

#### Scenario: The footer is taller than the usable viewport
- **WHEN** motion is enabled and the bottom of an oversized yellow footer first enters the usable viewport
- **THEN** the logos drop and settle without requiring the top of the footer to be visible at the same time

#### Scenario: A visitor prefers reduced motion
- **WHEN** the visitor uses the footer with reduced motion enabled
- **THEN** the logos remain still and can still be bitten and removed without animated movement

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
Each new game SHALL shuffle two cyan, two magenta, and one ink logo. The pieces SHALL NOT use yellow, and the header logo SHALL remain unchanged.

#### Scenario: A visitor takes multiple bites from a colored logo
- **WHEN** a visitor bites a footer logo
- **THEN** its assigned color stays the same through each remaining bite stage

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

### Requirement: Studio Instagram
The footer contact information SHALL show a link to the studio’s Instagram profile when its public URL is configured. The site SHALL NOT show a placeholder link when no URL is configured.

#### Scenario: A visitor looks for the studio’s Instagram
- **WHEN** the studio has configured its Instagram URL
- **THEN** the footer shows an Instagram link to that URL

### Requirement: Copyright strip
The site SHALL show a compact black copyright strip directly below the yellow footer, with 8px of vertical padding.

#### Scenario: A visitor reaches the end of the page
- **WHEN** a visitor scrolls below the footer
- **THEN** the strip shows only “© 2026 Panetone Studios”

### Requirement: Tactile action buttons
Shared action buttons SHALL use a raised edge that visibly depresses while an enabled button is pressed and restores on release. Buttons SHALL retain visible keyboard focus and their existing actions.

#### Scenario: A visitor presses an enabled button
- **WHEN** a visitor presses and releases a shared action button with a pointer or keyboard
- **THEN** the edge visibly compresses and returns to its raised appearance without shifting surrounding content
