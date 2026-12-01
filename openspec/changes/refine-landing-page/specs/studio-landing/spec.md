# Studio Landing Spec Delta

## MODIFIED Requirements

### Requirement: Site navigation
The site SHALL provide header navigation to key homepage sections and a footer sitemap linking to the site's published routes and key homepage sections. The shared header SHALL remain fixed at the top, transparent at the top of the page and cyan after scrolling, without covering section link destinations.

#### Scenario: A visitor follows a section link
- **WHEN** a visitor activates the Hex, About, or Contact link in the header or footer, including from `/design`
- **THEN** the link takes them to the corresponding section on `/`
- **AND** the section starts below the fixed header and receives focus

#### Scenario: A visitor navigates by keyboard
- **WHEN** a visitor tabs through the header and footer
- **THEN** they can identify the focused link and activate it without a pointer

#### Scenario: A visitor scrolls away from and back to the top
- **WHEN** a visitor scrolls down from the top of `/` or `/design`
- **THEN** the header remains pinned to the viewport and changes from transparent to cyan
- **AND** it becomes transparent again when the visitor returns to the top

## ADDED Requirements

### Requirement: Viewport-scale panels
The homepage hero and shared footer SHALL each fill at least the usable viewport height and grow when needed to fit their content, without forcing scroll snapping or clipping content.

#### Scenario: A visitor reads the opening and closing panels
- **WHEN** the homepage is viewed on mobile or desktop
- **THEN** the hero and footer each occupy a full or near-full visible viewport, accounting for mobile browser controls

#### Scenario: Content needs more room
- **WHEN** the viewport is too short or narrow to fit a panel's content within one screen
- **THEN** ordinary scrolling exposes all content and controls without horizontal scrolling

### Requirement: Angled footer identity
The shared footer SHALL use a yellow panel with a thin magenta top edge that follows its slant, while keeping the studio logo and sitemap upright.

#### Scenario: The footer has room for two columns
- **WHEN** a visitor reaches the footer on a wide screen
- **THEN** the sitemap is on the left and the studio logo is on the right

#### Scenario: The footer has limited horizontal space
- **WHEN** a visitor reaches the footer on a narrow screen
- **THEN** the sitemap stacks above the studio logo and remains fully usable

### Requirement: Tactile action buttons
Shared action buttons SHALL use a raised edge that visibly depresses while an enabled button is pressed and restores on release. Buttons SHALL retain visible keyboard focus and their existing actions.

#### Scenario: A visitor presses an enabled button
- **WHEN** a visitor presses and releases a shared action button with a pointer or keyboard
- **THEN** the edge visibly compresses and returns to its raised appearance without shifting surrounding content
