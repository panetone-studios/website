# Proposal

## Why

`src/theme.css` mixes more than 500 lines of shared foundations, reusable components, and page-specific rules. Put rules near the code they style so contributors can find them without learning a new styling system.

## What Changes

- Keep plain CSS and use `src/theme.css` as the single stylesheet entry point. Extract rules into focused stylesheets alongside their components or pages, with shared foundations in a dedicated file.
- Keep responsive rules, interaction states, and animations near the styles they modify. Keep components shown on both routes, such as the studio artwork, on one shared stylesheet.
- Make this a move-only CSS refactor: preserve selectors, tokens, declarations, and cascade behavior. No visual changes, new dependencies, or route changes.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

None. `studio-landing` and `design-system-reference` retain all existing requirements.

## Impact

Affects `src/theme.css`, the new plain CSS files, and the stylesheet map in `AGENTS.md`. Existing lint, build, and browser tooling stays in place; both routes continue to use the same shared styles.
