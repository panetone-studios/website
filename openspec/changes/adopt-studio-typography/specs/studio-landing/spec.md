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
