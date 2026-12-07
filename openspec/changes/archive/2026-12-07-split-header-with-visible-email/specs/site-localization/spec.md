# Site Localization Spec Delta

## MODIFIED Requirements

### Requirement: Header language selector
The shared header SHALL place a compact language dropdown immediately to the right of the visible studio email text in the same panel. The trigger SHALL show `EN` or `PT-BR` with a down chevron on the right and no underline. The choices SHALL use the names “English” and “Português (Brasil)”, not flags. The trigger SHALL have a localized accessible name, and the selected language SHALL be identifiable without relying on color and announced by assistive technology.

#### Scenario: A visitor operates the dropdown from the keyboard
- **WHEN** a visitor tabs past the email copy control and opens the language selector with the keyboard
- **THEN** focus is visible and both choices can be reached with arrow keys and confirmed with Enter or Space
- **AND** highlighting an option does not change the website language or saved preference
- **AND** pressing Escape after highlighting another option closes the list without changing the selection and returns focus to the trigger

#### Scenario: A visitor opens the selector on a narrow screen
- **WHEN** a visitor opens the dropdown at a 320px viewport in either language
- **THEN** the full email address remains visible next to the selector, and both language choices remain within the viewport without horizontal overflow
- **AND** the trigger and options have pointer targets at least 24 by 24 CSS pixels, with visible focus that is not obscured by the fixed header

### Requirement: Language selector presentation and motion
The language selector SHALL have a borderless, transparent trigger with a right-aligned locale code and reserve space for the widest code. The trigger and dropdown options SHALL use 14px text at the default text scale. The selected option SHALL have a yellow background and a small dot. Pointer hover alone SHALL NOT add an outline; keyboard focus SHALL remain visible.

#### Scenario: A visitor switches between language codes
- **WHEN** a visitor switches between `EN` and `PT-BR`
- **THEN** the trigger keeps the same width and the neighboring header links do not shift
- **AND** the visible email address and the address copied do not change

#### Scenario: A visitor opens or closes the dropdown
- **WHEN** a visitor opens the dropdown with motion enabled
- **THEN** the dropdown fades in and the chevron rotates 180 degrees
- **AND** the chevron rotates back to its original position when the dropdown closes

#### Scenario: A visitor prefers reduced motion for the dropdown
- **WHEN** a visitor opens or closes the dropdown with reduced motion enabled
- **THEN** the dropdown and chevron change state immediately without animation
