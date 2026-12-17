# Design: Créditos de abertura

## One spread, two founders

Place the spread between the magenta Manifesto and the dark HexaBit spotlight. The paper background (`#fff9eb`) gives the page a visual break; use ink (`#171616`) for text and yellow (`#f6da1d`) for the flat portrait backing. Reuse the site's gutters, section spacing, and reading measure. Give the section heading and names Bricolage Grotesque, the role subheadings Inter, and the noninteractive tags JetBrains Mono with ink text on cyan, magenta, then yellow. Avoid card borders, counters, and extra labels.

The [Cody Brown About page](https://codybrowndesign.com/about/) informs the pairing of personal editorial copy with a photo. [Jan Decker](https://www.deckerj.com/) informs the portrait's role in the scroll story. The distinctive Panetone detail is the single print-like portrait position: preserve each photo’s composition and tilt only the frame during the handoff, without a pointer effect.

## Content and hierarchy

Use “Por trás da Panetone” (`h2`), followed by each founder's name (`h3`), role (`h4`), biography (`p`), and responsibility tags (a list). On stacked layouts, the portrait sits after the role and before the biography. Keep the supplied first-person Brazilian Portuguese copy and add faithful English translations in the editorial catalogs. Founder names and asset references do not change with locale.

| Founder | Role | Proposed responsibility tags | Portrait |
| --- | --- | --- | --- |
| Malu Fernandes | Artista e diretora criativa | Direção criativa, Direção de arte, Concepção visual | `public/photos/malu.jpg` (3038 × 3165) |
| Eduardo Régis | Desenvolvedor mobile e game designer | Liderança técnica, Mecânicas, Sistemas de jogo | `public/photos/dudu.jpeg` (1774 × 1538) |

**Malu’s bio:** Artista e diretora criativa com mais de seis anos de experiência em diferentes áreas da criação visual e audiovisual. Ao longo da trajetória, trabalhei com ilustração, animação, direção de arte e desenvolvimento de personagens, entre outras linguagens. Na Panetone, participo da concepção e direção dos projetos, explorando caminhos visuais, narrativos e interativos para dar vida a ideias com personalidade própria.

**Eduardo’s bio:** Desenvolvedor mobile e game designer com +5 anos de experiência, lidero tecnicamente a criação de mecânicas e sistemas funcionais.

Use the shared corner radius and ink borders on the yellow frame and inset photos. A static raised bottom edge distinguishes the frame from the paper. Reserve a stable portrait footprint so the crossfade does not move either column. Render intrinsic image dimensions and lazy-load the below-the-fold portraits; verify Eduardo's image is available by the handoff. Keep the assets replaceable and preserve the whole face and intentional framing. The portraits sit beside the headings that identify each founder, so use empty alt text and keep the purely visual handoff out of the accessibility tree.

## Native scroll, reversible handoff

The left column stays in normal flow and never swaps or pins its copy. On a wide layout with enough height below the fixed header, hold the right portrait stage with CSS sticky and the existing measured header offset. Reveal the first portrait with a short lift and fade. Crossfade in place when Eduardo's entire profile, including the tags, comes into view. If the profile is too tall to fit in the reading area, crossfade when its top reaches the portrait's sticky top edge instead. Tilt the frame from 4° left for Malu to 4° right for Eduardo alongside the crossfade. Reverse both effects when crossing the same threshold upward. Keep the hold bounded by the section: no wheel capture, fake scroll padding, or waiting before users can move into HexaBit.

Echo the Manifesto with a small, one-time rise-and-fade for the names and bio paragraphs. Do not copy its layered passage layout: text remains readable and selectable, keeps its space, and never waits for animation. Use only short opacity and transform changes, with no autoplay loop or announcements. With reduced motion or insufficient room (including zoom and short viewports), show each founder in a static stack and disable the reveals and handoff. If scroll enhancement is unavailable, both profiles and portraits still render.
