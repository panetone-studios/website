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
- **THEN** the next project section identifies HexaBit as the studio's current game, with the IN PROGRESS strip immediately above it

#### Scenario: No public game media is available
- **WHEN** the studio has not supplied approved public media for HexaBit
- **THEN** the spotlight still identifies the game without broken embeds or fabricated game footage

### Requirement: About the studio
The homepage SHALL include an About section explaining why Panetone Studios exists.

#### Scenario: A visitor reads About
- **WHEN** a visitor reaches the About section
- **THEN** they can read about the studio's motivation to create art through games

### Requirement: Direct studio email
The shared footer SHALL display the studio-approved public email address as selectable text and a clickable email link.

#### Scenario: A visitor wants to use webmail instead
- **WHEN** a visitor reaches the footer
- **THEN** they can copy the displayed address and use it in their chosen email service

### Requirement: Site navigation
The site SHALL provide header navigation to key homepage sections and a footer sitemap linking to the site's published routes and key homepage sections. The shared header SHALL remain fixed, with a transparent background and bottom border at zero scroll, and a cyan background and black bottom border above zero scroll. Its home link SHALL display the supplied studio logo at 50px tall without a separate visible wordmark and have an accessible name.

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
- **THEN** the header remains pinned as its background transitions to cyan and its bottom border to black; both return to transparent at the top
- **AND** both change immediately instead of transitioning when reduced motion is enabled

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
The homepage SHALL place a horizontal strip immediately above the HexaBit spotlight. It SHALL display repeated IN PROGRESS text with no separate label or playback controls. It SHALL scroll left once for less than five seconds and remain static afterward or when reduced motion is enabled.

#### Scenario: A visitor views the current project status
- **WHEN** the visitor sees the strip for the first time with motion enabled
- **THEN** the repeated text scrolls left briefly like an LED display

#### Scenario: Motion is complete or reduced
- **WHEN** the animation finishes or reduced motion is enabled
- **THEN** the repeated text stays visible without scrolling

### Requirement: Footer identity
The shared footer SHALL use a yellow panel with a thin, straight magenta top edge. It SHALL sit between the preceding section and the copyright strip without gaps or overlap.

#### Scenario: The footer has room for two columns
- **WHEN** a visitor reaches the footer on a wide screen
- **THEN** the vertical sitemap and contact information are side by side on the left, and the studio logo is aligned to the bottom right

#### Scenario: The footer has limited horizontal space
- **WHEN** a visitor reaches the footer on a narrow screen
- **THEN** the sitemap and contact information stack above the studio logo and remain fully usable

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
