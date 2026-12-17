# Tasks

## 1. Content and structure

- [x] 1.1 Add editable `pt-BR` and `en-US` founder entries, with separate shared names and portrait metadata; preserve the supplied Portuguese bios.
- [x] 1.2 Compose a standalone founder section on the homepage between Manifesto and HexaBit, reusing the shared type, layout, and surface styles. Add the brief to `docs/design-system.md`.

## 2. Portrait and motion

- [x] 2.1 Build the responsive shared portrait stage with a stable footprint and a static stacked fallback. Use the two supplied portraits and verify the framing at wide and narrow sizes.
- [x] 2.2 Add the bounded sticky hold, reversible handoff, and brief entrances. Verify the handoff with Eduardo's short bio and release before HexaBit without adding artificial scroll space.

## 3. Verification

- [x] 3.1 Add browser coverage for localized copy and heading order, the handoff in both scroll directions, stage release, and the narrow, short, enlarged-text, and reduced-motion fallbacks.
- [x] 3.2 Review readability, contrast, image dimensions and loading, and motion with the web interface guidelines. Run `npm run lint:css`, `npm test`, `npm run build`, and the relevant Playwright checks.

The founder checks pass. The full Playwright run reported 136 passes and two footer failures: a logo-game bounds assertion after resize and an ambiguous `/@/` selector that matches both email and Instagram links.
