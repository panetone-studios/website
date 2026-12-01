# Design

## Context

The repository has an OpenSpec scaffold but no frontend, tests, hosting configuration, or publishable assets. See `proposal.md` for motivation and `specs/` for behavior. This design sets architectural defaults; it does not settle final copy, artwork, or detailed component layouts.

## Goals / Non-Goals

**Goals:**
- Keep two directly accessible React routes deployable without a backend.
- Keep the design rules readable before any application code is written and make the published reference reflect what the site uses.
- Keep a clear boundary between presentation and editorial content.

**Non-Goals:**
- Build a content editor, choose a CMS vendor, or establish a general plugin system.
- Lock in final component art direction or add a bespoke interactive experience.

## Decisions

1. **Use React, Vite, and React Router with browser URLs.** Route `/` to the landing page and `/design` to the design reference in a shared header/footer shell. Use stable `#hex`, `#about`, and `#contact` anchors and verify they resolve from both routes, including after client-side navigation. Configure the eventual static host to serve the app entry point for direct visits and refreshes at `/design`. Browser URLs meet the route requirement unlike a hash router; a server-rendered framework would add complexity this release does not require.
2. **Use a small local content module rather than inline editorial copy or a live CMS.** Keep studio copy, the approved public contact address, the Hex summary, and optional media references in structured data that page components consume. A future CMS can map its response to that shape; don't build a network adapter now. If no approved media is available, publish a text-only spotlight rather than a misleading placeholder asset.
3. **Make the implemented design system the source of truth.** Following [Design Systems for AI Agents](https://www.lukew.com/ff/2164/design-systems-for-ai-agents), keep token values and responsive grid rules in the shared stylesheet and component behavior in shared React components. Use `docs/design-system.md` to explain when and how to use them without duplicating token values or breakpoint definitions. Create the guide and root `AGENTS.md` before scaffolding the application. Require agents to read the guide before drafting code instructions or writing code, then inspect and reuse existing components, shared classes, and CSS variables rather than recreating components or hard-coding color, typography, spacing, or grid values. If an existing pattern does not cover a legitimate new need, extend the shared system instead of adding page-local duplicates. Render the same guide on `/design` alongside live swatches, layout samples, and component examples built with the production tokens, styles, and components. This keeps the reference current without screenshots or separately styled examples.
4. **Use semantic color tokens and CSS-driven SVG motion.** Define cyan, magenta, yellow, and black with a light neutral where needed for readable surfaces. Start with a decorative studio SVG whose animation only runs when reduced motion is not requested. Keep content in normal document order rather than tying visibility to animation progress. CSS is sufficient for the initial effect; scroll-driven scripting or an animation library can wait until interaction has a specific purpose.
5. **Delegate contact drafts to the visitor's email app.** Build a `mailto:` link from the configured studio address and encode the subject and body separately, preserving body line breaks. Keep the entered text local to the form; do not transmit, persist, or track it. Show the same address as a separate, selectable `mailto:` link with no prefilled fields. This keeps the MVP static and avoids a form service or server-side delivery.

## Risks / Trade-offs

- **Deep links fail on the wrong host configuration** → Verify direct `/design` loads, refreshes, and links back to homepage anchors in a preview environment.
- **Bright colors can make text and focus states hard to see** → Test the chosen foreground/background pairs and check focus visibility on each relevant surface.
- **Investor-facing content may not be approved at implementation time** → Use only confirmed studio and project facts; review copy and media and confirm the public contact address with the studio before publication.
- **Email handlers are device-dependent** → Label the action “Open email app,” never report a successful send, and keep the address visible and copyable for visitors who prefer webmail or have no handler configured.

## Migration Plan

There is no previous site or data to migrate. Build and verify a preview before publishing a static release. Once prior releases exist, roll back by redeploying the last verified build and its routing configuration.
