# Studio Landing Spec Delta

## MODIFIED Requirements

### Requirement: About the studio
The homepage SHALL place a full-width yellow About section with ink text immediately after the hero and before the current-work strip. It SHALL present one localized level-two welcome heading and one localized paragraph about the Brazilian indie studio and what drives it. The focusable `/#about` destination SHALL remain valid for direct links and existing header and footer navigation.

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

## ADDED Requirements

### Requirement: About title reveal and reading hold
With motion enabled, the About heading SHALL reveal once per homepage visit when it first becomes visible below the fixed header, with its letters rising and settling in a short stagger. On wide, tall-enough layouts the copy SHALL briefly stick below the fixed header during ordinary scrolling, then release before the current-work strip. The paragraph SHALL remain readable throughout. Neither effect SHALL delay access to the copy, take over scrolling, or obstruct keyboard focus.

#### Scenario: A visitor scrolls through About
- **WHEN** a visitor scrolls into About with motion enabled and both columns fit below the fixed header
- **THEN** the heading settles from a short, staggered letter reveal into its stable reading position while the paragraph remains still within its column
- **AND** continued scrolling releases the sticky copy and reaches the current-work strip and HexaBit without waiting for the reveal or interacting with a control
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
