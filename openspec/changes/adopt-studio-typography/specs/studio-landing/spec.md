# Spec Delta

## MODIFIED Requirements

### Requirement: Site navigation
The site SHALL provide header navigation to key homepage sections and a footer sitemap linking to the site's published routes and key homepage sections. The shared header SHALL remain fixed as one continuous bar, transparent at zero scroll and cyan above zero scroll. Its home link SHALL display the supplied studio logo at 50px tall without a separate visible wordmark and have an accessible name.

#### Scenario: A visitor follows a section link
- **WHEN** a visitor activates the HexaBit or About link in the header or footer, including from `/design`
- **THEN** the link takes them to the corresponding section on `/` using smooth scrolling unless reduced motion is enabled
- **AND** the section starts below the fixed header and receives focus

#### Scenario: A visitor activates the Contact call to action
- **WHEN** a visitor activates the Contact link in the header
- **THEN** the footer contact information on the current route scrolls into view and receives focus
- **AND** Contact uses Inter and retains link semantics without button styling or a surrounding button

#### Scenario: A visitor navigates by keyboard
- **WHEN** a visitor tabs through the header and footer
- **THEN** they can identify the focused link and activate it without a pointer

#### Scenario: A visitor scrolls away from and back to the top
- **WHEN** a visitor scrolls down from the top of `/` or `/design`
- **THEN** the header remains pinned as its background transitions to cyan and yellow, magenta, and ink rules reveal from left to right with staggered starts
- **AND** the background returns to transparent and the rules collapse when the visitor returns to the top
- **AND** the background and rules change immediately when reduced motion is enabled
