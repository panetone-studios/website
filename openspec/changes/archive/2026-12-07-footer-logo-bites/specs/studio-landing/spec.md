# Studio Landing Spec Delta

## MODIFIED Requirements

### Requirement: Footer identity
The shared footer SHALL use a yellow panel with a thin, straight magenta top edge. It SHALL sit between the preceding section and the copyright strip without gaps or overlap. It SHALL reserve space for the footer logo game without obstructing navigation, contact information, or scrolling. The sitemap and contact details SHALL stay readable and interactive above moving logos.

#### Scenario: The footer has room for two columns
- **WHEN** a visitor reaches the footer on a wide screen
- **THEN** the vertical sitemap and contact information are side by side on the left, and the logo launch area and game controls are on the right

#### Scenario: The footer has limited horizontal space
- **WHEN** a visitor reaches the footer on a narrow screen
- **THEN** the sitemap and contact information stack above the logo launch area and game controls and remain fully usable

## ADDED Requirements

### Requirement: Footer logo gravity drop
The shared footer SHALL stage five whole logos in a staggered stack before releasing them into a gravity drop bounded by the yellow footer panel. The logos SHALL be able to travel underneath the footer content without entering other sections. It SHALL release them once per game when the yellow panel is fully visible, or when its bottom is visible if the panel cannot fit in the usable viewport.

#### Scenario: A footer that fits is partially visible
- **WHEN** motion is enabled and only part of a yellow footer that fits below the fixed header is visible
- **THEN** the logos hold their starting positions
- **AND** they visibly bounce and tumble before settling into a pile when the whole yellow panel first becomes visible, without waiting for the copyright strip

#### Scenario: The footer is taller than the usable viewport
- **WHEN** motion is enabled and the bottom of an oversized yellow footer first enters the usable viewport
- **THEN** the logos drop and settle without requiring the top of the footer to be visible at the same time

#### Scenario: A visitor prefers reduced motion
- **WHEN** the visitor uses the footer with reduced motion enabled
- **THEN** the logos remain still and can still be bitten and removed without animated movement

### Requirement: Mouse nudges in the footer logo pile
After gravity releases, a moving mouse pointer SHALL nudge a logo it passes through in the direction of the sweep and can spin it. The motion SHALL stay within the play area and SHALL NOT take bites.

#### Scenario: A visitor sweeps across a released logo
- **WHEN** a visitor moves a mouse pointer across a released logo with motion enabled
- **THEN** the logo responds to the sweep and can bump its neighbors, even if the pile had settled
- **AND** parking the mouse does not keep pushing the logo
- **AND** clicking the logo still takes exactly one bite

#### Scenario: A visitor prefers reduced motion or uses touch
- **WHEN** reduced motion is enabled or the pointer is a touch contact
- **THEN** the pointer does not nudge the logos
- **AND** bite controls remain usable

### Requirement: Shuffled footer logo colors
Each new game SHALL shuffle two cyan, two magenta, and one ink logo. The pieces SHALL NOT use yellow, and the header logo SHALL remain unchanged.

#### Scenario: A visitor takes multiple bites from a colored logo
- **WHEN** a visitor bites a footer logo
- **THEN** its assigned color stays the same through each remaining bite stage

### Requirement: Bite sound and mute control
The footer SHALL play one short crunch on each registered bite when sound is enabled and SHALL offer a mute control. Audio SHALL NOT play on load, pointer movement, or collisions. Bites SHALL remain usable without browser audio.

#### Scenario: A visitor bites a muted logo
- **WHEN** a visitor mutes bite sound and activates a logo
- **THEN** the bite still registers and no sound plays

### Requirement: Independent footer logo bites
Each footer logo SHALL respond to click, tap, and keyboard activation. Each activation SHALL take one bite from only the chosen logo. Its fourth bite SHALL remove it. The remaining logos SHALL stay playable.

#### Scenario: A visitor repeatedly activates one logo
- **WHEN** a visitor activates a whole logo three times
- **THEN** it shows the one-bite studio artwork, then the two-bite artwork, then the three-bite artwork
- **AND** no other logo changes its bite count

#### Scenario: A visitor takes the fourth bite
- **WHEN** a visitor activates a three-bite logo
- **THEN** that logo disappears and is no longer interactive
- **AND** with motion enabled and gravity released, any logos supported by it can fall and resettle
- **AND** removing the logo does not resize the footer or interrupt access to its links

#### Scenario: A focused logo is removed
- **WHEN** a visitor takes the fourth bite while that logo has keyboard focus
- **THEN** focus moves to a remaining logo, or to the game region if none remain
