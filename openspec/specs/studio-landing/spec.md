# Studio Landing Specification

## Purpose

Give potential investors and players a public introduction to Panetone Studios, its artistic purpose, and its current game, Hex, and a way to contact the studio.

## Requirements

### Requirement: Studio-first introduction
The homepage SHALL introduce Panetone Studios as an independent game development studio that makes games as a form of artistic expression. The hero SHALL focus on the studio rather than on Hex.

#### Scenario: A visitor opens the homepage
- **WHEN** a visitor loads `/` at the top of the page
- **THEN** the hero names Panetone Studios and communicates its artistic focus before the visitor reaches the Hex spotlight

### Requirement: Hex spotlight
The homepage SHALL present Hex as the studio's current game in a section after the hero that visitors can reach by ordinary scrolling without waiting for motion or interacting with a widget.

#### Scenario: A visitor scrolls past the introduction
- **WHEN** a visitor scrolls beyond the hero
- **THEN** the next content section identifies Hex as the studio's current game

#### Scenario: No public game media is available
- **WHEN** the studio has not supplied approved public media for Hex
- **THEN** the spotlight still identifies the game without broken embeds or fabricated game footage

### Requirement: About the studio
The homepage SHALL include an About section explaining why Panetone Studios exists.

#### Scenario: A visitor reads About
- **WHEN** a visitor reaches the About section
- **THEN** they can read about the studio's motivation to create art through games

### Requirement: Contact draft
The homepage SHALL include a Contact section after About with subject and message fields and an “Open email app” action. The action SHALL open a draft addressed to the studio with the entered text. The site SHALL NOT send or store the message or claim it was sent.

#### Scenario: A visitor prepares a message
- **WHEN** a visitor enters a subject and multiline message and activates “Open email app” on a device with an email handler
- **THEN** the handler opens a draft addressed to the studio with the entered subject and message, preserving punctuation and line breaks
- **AND** the visitor must send the message from their email app

### Requirement: Direct studio email
The Contact section SHALL display the studio-approved public email address as selectable text and a clickable link, independently of the draft action.

#### Scenario: A visitor wants to use webmail instead
- **WHEN** a visitor has no configured email handler or prefers not to use it
- **THEN** they can copy the displayed address and use it in their chosen email service without using the form

### Requirement: Site navigation
The site SHALL provide header navigation to key homepage sections and a footer sitemap linking to the site's published routes and key homepage sections.

#### Scenario: A visitor follows a section link
- **WHEN** a visitor activates the Hex, About, or Contact link in the header or footer, including from `/design`
- **THEN** the link takes them to the corresponding section on `/`

#### Scenario: A visitor navigates by keyboard
- **WHEN** a visitor tabs through the header and footer
- **THEN** they can identify the focused link and activate it without a pointer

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
