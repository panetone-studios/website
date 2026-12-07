# Studio Landing Specification Delta

## MODIFIED Requirements

### Requirement: Hex spotlight
The homepage SHALL present HexaBit as the studio's current game after the hero. Visitors SHALL be able to reach it by ordinary scrolling without waiting for motion or interacting with a widget. The existing `/#hex` destination SHALL remain valid.

#### Scenario: A visitor scrolls past the introduction
- **WHEN** a visitor scrolls beyond the hero
- **THEN** the next project section identifies HexaBit as the studio's current game, with the localized current work strip immediately above it

#### Scenario: No public game media is available
- **WHEN** the studio has not supplied approved public media for HexaBit
- **THEN** the spotlight still identifies the game without broken embeds or fabricated game footage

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
