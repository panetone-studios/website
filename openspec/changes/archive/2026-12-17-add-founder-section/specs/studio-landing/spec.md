# Studio Landing Spec Delta

## ADDED Requirements

### Requirement: Founder introduction
The homepage SHALL present a paper section between the Manifesto and HexaBit that introduces Malu Fernandes followed by Eduardo Régis. It SHALL show a localized section heading, each founder's name and role as nested headings, the supplied biography as a paragraph, a portrait, and a list of responsibility tags under the biography. Names and portraits SHALL remain associated with the same founders in both languages.

#### Scenario: A visitor reads the profiles in Brazilian Portuguese
- **WHEN** the section is viewed in `pt-BR`
- **THEN** the section is titled “Por trás da Panetone”
- **AND** Malu Fernandes appears first as “Artista e diretora criativa” with `malu.jpg` and Eduardo Régis follows as “Desenvolvedor mobile e game designer” with `dudu.jpeg`
- **AND** both supplied biographies and the matching responsibility tags are visible in reading order, with ink text on cyan, magenta, and yellow tags in that order for each founder

#### Scenario: A visitor switches to English
- **WHEN** the visitor changes the language to English
- **THEN** the section title, roles, biographies, and tags update in place without changing the founders' names, portraits, or order

### Requirement: Founder portrait handoff
When the two-column layout has enough room and motion is enabled, the section SHALL keep the biographies in normal flow and place both portraits in a shared sticky stage below the fixed header. The stage SHALL reveal the first portrait and give the names and biography paragraphs a brief Manifesto-inspired entrance without delaying reading.

#### Scenario: A visitor scrolls down or back up through both profiles
- **WHEN** the visitor reads Malu's profile and scrolls until Eduardo's entire profile, including its responsibility tags, is in view
- **THEN** the portrait remains in view while space permits, shows Malu while Eduardo's profile is only partially entering, and crossfades to Eduardo when the whole profile is visible
- **AND** the rounded, bordered frame tilts from left for Malu to right for Eduardo as the rounded, bordered photos crossfade
- **AND** scrolling upward across the same point returns the stage and its leftward tilt to Malu
- **AND** the stage releases at the end of the section without changing text layout, intercepting scroll, or covering the next section

#### Scenario: Eduardo's profile is too tall to fit in the reading area
- **WHEN** the reading area cannot show Eduardo's whole profile at once but the portrait can still stick
- **THEN** the portrait crossfades when the top of Eduardo's profile reaches the portrait's sticky top edge

#### Scenario: Sticky motion cannot be used comfortably
- **WHEN** the viewport is narrow or too short below the fixed header, reduced motion is enabled, or the scroll enhancement is unavailable
- **THEN** each profile shows its name, role, portrait, biography, and tags in a static stack in that order
- **AND** no clipping or horizontal overflow prevents reading either profile
