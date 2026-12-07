# Studio Landing Spec Delta

## MODIFIED Requirements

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

## ADDED Requirements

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
