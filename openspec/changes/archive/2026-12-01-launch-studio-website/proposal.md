# Proposal

## Why

Panetone Studios needs a public website it can share with potential investors and players. The site should establish the studio's identity as an independent game developer making games as a form of artistic expression, then show Hex as its current project.

## What Changes

- Launch a studio-first homepage: a navigable header, a hero introducing Panetone Studios, a Hex spotlight further down the page, an About section explaining why the studio exists, and a sitemap footer.
- Add a Contact section after About with a short form that opens a draft in the visitor's email app and a visible studio email address for contacting the studio directly. The website will not send or store messages.
- Establish a colorful cyan, magenta, yellow, and black visual language with SVG motion and a reduced-motion alternative.
- Add a directly accessible `/design` route with design rules and live examples, backed by version-controlled guidance that agents must read before writing code.
- Build with React routing and keep editable copy and media separate from presentation so a future CMS can supply them. CMS integration, a standalone Hex page, and custom game-like interaction are outside this release.

## Capabilities

### New Capabilities

- `studio-landing`: Introduces the studio, showcases Hex, and lets visitors navigate the site and contact the studio.
- `design-system-reference`: Documents the site's visual rules and components for visitors and contributors, including a pre-code reading requirement for agents.

### Modified Capabilities

## Impact

This is a greenfield site. It introduces a React application, routing, local content, shared design tokens and components, and contributor guidance. Public Hex media, final studio copy, and the public contact address must be approved by the studio. The website requires no backend or form service.
