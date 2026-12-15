# Studio Landing Spec Delta

## RENAMED Requirements

- FROM: `### Requirement: Upcoming project and manifesto destinations`
- TO: `### Requirement: Upcoming project destinations`

## MODIFIED Requirements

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
- **AND** Our Manifesto reaches the localized Manifesto section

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

### Requirement: Upcoming project destinations
The landing page SHALL provide focusable `/#athid` and `/#zumbizim` sections with headings and minimal localized placeholder copy. Their presentation SHALL reuse the project spotlight's split layout and shared section styles without fabricating final project media.

#### Scenario: A visitor follows an unpublished project destination
- **WHEN** a visitor follows ATHID or Zumbizim from either route's header or footer
- **THEN** the corresponding landing-page section exists, names the project, and explains that more information is coming

## ADDED Requirements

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
