# Site Localization Specification

## Purpose

Let visitors use the Panetone Studios site in English or Brazilian Portuguese while keeping localized copy easy for contributors to maintain.

## Requirements

### Requirement: Header language selector
The shared header SHALL place a language dropdown after Contact, immediately to its right on desktop and below it in the mobile panel. Its trigger SHALL show the active full name, “English” or “Português (Brasil)”, with a language icon and down chevron, no flags or underline, and a localized accessible name. The selected option SHALL be identifiable without relying on color and announced by assistive technology.

#### Scenario: A visitor operates the dropdown from the keyboard
- **WHEN** a visitor tabs past Contact and opens the language selector with the keyboard
- **THEN** focus is visible and both choices can be reached with arrow keys and confirmed with Enter or Space
- **AND** highlighting an option does not change the website language or saved preference
- **AND** pressing Escape after highlighting another option closes the list without changing the selection and returns focus to the trigger

#### Scenario: A visitor opens the selector on a narrow screen
- **WHEN** a visitor opens the mobile panel and then the language dropdown at a 320px viewport in either language
- **THEN** Contact and the selector remain grouped and usable in vertical reading order, and both language choices remain within the viewport without horizontal overflow
- **AND** the trigger and options have pointer targets at least 24 by 24 CSS pixels, with visible focus that is not obscured by the fixed header

### Requirement: Language selector presentation and motion
The language selector SHALL have a borderless, transparent trigger with a right-aligned full language name sized to the active name and its icons and padding, without hidden alternate translations reserving width. The selected option SHALL have a yellow background and a small dot. Pointer hover alone SHALL NOT add an outline; keyboard focus SHALL remain visible.

#### Scenario: A visitor switches between language codes
- **WHEN** a visitor switches between English and Português (Brasil)
- **THEN** only the active name contributes text width to the trigger
- **AND** the trigger and neighboring labels can naturally resize or reflow rather than retain the widest translation's dimensions
- **AND** navigation and language controls remain readable and reachable at mobile and desktop widths

#### Scenario: A visitor opens or closes the dropdown
- **WHEN** a visitor opens the dropdown with motion enabled
- **THEN** the dropdown fades in and the chevron rotates 180 degrees
- **AND** the chevron rotates back to its original position when the dropdown closes
- **AND** the language icon does not rotate

#### Scenario: A visitor prefers reduced motion for the dropdown
- **WHEN** a visitor opens or closes the dropdown with reduced motion enabled
- **THEN** the dropdown and chevron change state immediately without animation

#### Scenario: A visitor reads the language trigger over the scrolled header
- **WHEN** the inline language trigger is displayed over the deep-cyan scrolled surface
- **THEN** its text and icons inherit the header's paper color instead of remaining hard-coded ink
- **AND** the opened language list retains its own readable paper-surface presentation and selected-option indicator

### Requirement: Language selection and persistence
The site SHALL default to US English and remember a visitor's explicit selection of US English or Brazilian Portuguese across routes and reloads when browser storage is available. Switching languages SHALL preserve the current URL and hash without reloading or replaying route scroll and focus behavior.

#### Scenario: A visitor switches language on an anchored page
- **WHEN** a visitor chooses Português (Brasil) while on `/#about`
- **THEN** the visible copy and selector update in place and the URL stays `/#about`
- **AND** the choice applies when the visitor navigates to `/design` or reloads

#### Scenario: There is no usable saved preference
- **WHEN** a visitor opens the site with no saved preference, an unsupported saved language, or unavailable browser storage
- **THEN** the site loads in English and the dropdown still switches the language for the current visit

### Requirement: Localized public copy
The site SHALL present homepage copy, shared interface text, accessibility labels, and browser metadata in the selected language. The document language SHALL match the active locale. Locale changes SHALL leave studio and game names, contact destinations, section identifiers, and interactive game state intact.

#### Scenario: A visitor reads the site in Brazilian Portuguese
- **WHEN** a visitor changes the language to `pt-BR`
- **THEN** the landing content, navigation, footer, game instructions and pluralized accessibility labels, and page metadata use Brazilian Portuguese
- **AND** the root document language is `pt-BR`

#### Scenario: A visitor opens the design reference in Brazilian Portuguese
- **WHEN** a visitor loads `/design` with Brazilian Portuguese selected
- **THEN** the shared interface, headings outside the guide, and live examples use Brazilian Portuguese
- **AND** the English Markdown guide is explicitly identified as English and has an English language attribute

### Requirement: Editable locale content
Contributors SHALL be able to edit translations and editorial copy for either locale in version-controlled content files without editing React components. Missing translations SHALL fall back to English rather than exposing a key or blank text.

#### Scenario: A contributor updates a single language
- **WHEN** a contributor changes the Brazilian Portuguese studio introduction in its locale file and rebuilds the site
- **THEN** the Portuguese homepage reflects the edit and the English introduction does not change

#### Scenario: A Portuguese translation is missing
- **WHEN** a Brazilian Portuguese translation entry is absent and its English equivalent exists
- **THEN** the site displays the English text instead of a raw key or empty value
