# Design System Reference Specification

## Purpose

Give studio contributors and agents a maintained reference for the visual rules and reusable components used by the public website.

## Requirements

### Requirement: Public design reference
The site SHALL publish a design-system page at `/design` that explains the palette, typography, spacing, accessibility, and motion rules and demonstrates shared components used on the site.

#### Scenario: A visitor opens the design reference directly
- **WHEN** a visitor opens or reloads `/design`
- **THEN** the design reference renders and shows the rules and live component examples without requiring a prior homepage visit

#### Scenario: A visitor uses the sitemap
- **WHEN** a visitor follows the design-system link in the footer
- **THEN** they reach `/design`

### Requirement: Pre-code design guidance
The repository SHALL provide a version-controlled, agent-readable counterpart to `/design` and a root contributor instruction requiring agents to read it before drafting code instructions or implementing changes.

#### Scenario: An agent starts work without a running site
- **WHEN** an agent reads the repository's root instructions before drafting code instructions or editing code
- **THEN** it is directed to the design rules and can read them without running the application

### Requirement: Current design examples
The design reference SHALL show examples that use the site's current shared components and visual tokens.

#### Scenario: A shared style changes
- **WHEN** a shared component or token used in a live example changes
- **THEN** the example reflects the current implementation rather than an outdated screenshot or duplicate style
