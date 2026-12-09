# Spec Delta

## ADDED Requirements

### Requirement: Studio typography roles
The site SHALL use Bricolage Grotesque for editorial headings, subheadings, and conventional-sized reading text, Inter for small supporting text, and JetBrains Mono for buttons, pills, compact section labels, status-strip text, and code. Explicit mono roles SHALL take precedence over the small-text role.

#### Scenario: A visitor reads the homepage and design reference
- **WHEN** the studio fonts finish loading on `/` or `/design`
- **THEN** headings and conventional-sized paragraphs use Bricolage Grotesque
- **AND** small supporting copy, including the copyright, uses Inter
- **AND** small navigation links, including header Contact, use Inter rather than the mono button role
- **AND** shared buttons, compact section labels, the status strip, and code use JetBrains Mono

#### Scenario: A mono element has small text
- **WHEN** a button, pill, or compact section label uses a small text size
- **THEN** it retains JetBrains Mono rather than switching to Inter

### Requirement: First-party font delivery
The site SHALL serve its studio fonts from the same origin without requiring a third-party font service. Font loading SHALL allow fallback text to remain visible, and a failed font request SHALL NOT prevent reading or using controls.

#### Scenario: Studio fonts load normally
- **WHEN** a visitor opens either public route
- **THEN** font files are requested from the site's own origin
- **AND** text is visible in a fallback font while the requested studio font is unavailable

#### Scenario: A font request fails
- **WHEN** studio font requests fail
- **THEN** all text remains readable with suitable sans-serif or monospace fallbacks
- **AND** navigation, language selection, and action controls remain usable

### Requirement: Bilingual typography coverage
The selected fonts SHALL support the letters, diacritics, punctuation, and symbols used by the English and Brazilian Portuguese content without missing-glyph placeholders.

#### Scenario: A visitor changes the language
- **WHEN** a visitor switches between US English and Brazilian Portuguese on either public route
- **THEN** the text retains its assigned font roles
- **AND** accented Portuguese text and the copyright symbol render without missing-glyph placeholders

### Requirement: Responsive typography readability
Typography SHALL preserve readable content and usable controls at mobile and desktop widths and at 200 percent browser zoom. Font changes SHALL NOT clip headings or controls, create page-wide horizontal overflow, obscure section targets beneath the fixed header, or overlap navigation and language controls.

#### Scenario: A visitor views a narrow layout or zooms in
- **WHEN** a visitor reads either public route at mobile width or 200 percent browser zoom in either supported language
- **THEN** headings, body copy, supporting text, and controls remain readable without clipping or page-wide horizontal scrolling
- **AND** navigation and language controls remain reachable without overlap

#### Scenario: A visitor follows a section link after font loading
- **WHEN** a visitor activates a section link after studio fonts load and change header dimensions
- **THEN** the focused section target remains visible below the fixed header

### Requirement: Typography reference specimens
The written design guide SHALL explain the three font families and their roles. The live design reference SHALL demonstrate headings, conventional-sized body copy, small supporting copy, and mono text using production typography styles and shared components rather than isolated duplicate styles.

#### Scenario: A contributor reviews the typography system
- **WHEN** a contributor reads the guide or opens `/design`
- **THEN** the guide identifies Bricolage Grotesque, Inter, and JetBrains Mono and explains when to use each
- **AND** `/design` shows live specimens for each font role, including a shared button and compact label
- **AND** the guide distinguishes Inter navigation links from JetBrains Mono action buttons and no longer directs contributors to give header Contact the shared button appearance

#### Scenario: A visitor reads localized specimens
- **WHEN** a visitor switches the design reference between supported languages
- **THEN** new specimen headings and descriptive copy use the selected language
- **AND** font family names remain identifiable and the existing English written-guide convention is retained
