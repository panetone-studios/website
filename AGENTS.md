# Panetone Studios

Before drafting code instructions or writing code, read [the design-system guide](docs/design-system.md). The guide is also rendered at `/design`; the site does not need to be running to read it.

## Architecture

- `src/main.jsx` is the React entry point and defines the routes and shared layout. Keep route declarations here and route-level composition in `src/pages/` (`/` and `/design`).
- `src/components/` holds the shared site shell, UI primitives, and standalone sections. Give each component a folder with its JSX, any component-specific CSS, and a named export in `index.js`. Re-export components from `src/components/index.js` for pages and the app entry point. Inside `src/components/`, import sibling components from their own `index.js` to avoid cycles. Components must not import pages.
- `src/content.js` holds editable studio and game content and public contact configuration. Keep this data separate from presentation so a future CMS can replace the source. Keep pure helpers such as the `mailto:` URL builder in `src/email.js` independent of React.
- `src/theme.css` is the single CSS entry point and defines the import order. `src/styles/base.css` holds tokens, resets, and shared layout utilities. Component and page styles live alongside their JSX in `src/components/` and `src/pages/`. `/design` renders the written guide and demonstrates the same styles and components used by the homepage.
- `tests/` contains unit tests; `tests/browser/` contains Playwright checks for navigation, layout, and browser behavior. `openspec/` holds specifications and change plans, not runtime code.

## Code quality and readability

All generated or modified code, including tests, must follow these principles:

- Separate logical blocks with blank lines so setup, actions, assertions, and cleanup are easy to distinguish. Group closely related statements; do not add a blank line after every statement.
- Use descriptive names and named intermediate values instead of dense expressions or deeply nested inline calculations.
- Use explicit braces for conditional and loop bodies, including single-statement bodies.
- Extract repeated logic into small, clearly named helpers when it improves readability. Avoid unnecessary abstractions or helpers that merely obscure straightforward code.
- Handle nullable results and meaningful empty states explicitly. Tests must fail clearly rather than silently passing because an assertion loop received an empty collection.
- Keep tests readable as behavior descriptions, with focused assertions and reliable cleanup for resources or intercepted requests.
- Preserve behavior and test coverage during readability refactors. Run the relevant checks and report any failures rather than weakening assertions or hiding errors.

## Commit messages

Use Conventional Commits for every commit: `<type>(<optional-scope>): <description>`. Choose a type that reflects the change, such as `feat`, `fix`, `refactor`, `test`, `docs`, or `chore`. Use a concise, imperative description, for example `feat(typography): adopt studio font roles`. Mark breaking changes with `!` before the colon and explain them in a `BREAKING CHANGE:` footer. Keep commits focused and do not include unrelated working-tree changes without explicit authorization.

## CSS and verification

Inspect the shared stylesheet and components before creating UI. Reuse existing components, layout classes, and CSS variables rather than hard-coding color, type, spacing, or grid values. If a new pattern is needed, extend the shared system and demonstrate it on `/design` when useful.

All CSS under `src/` must pass `npm run lint:css` using `stylelint.config.mjs` and `stylelint-config-standard`. Run it after CSS edits; `npm run lint:css -- --fix` can fix some issues automatically. Fix remaining violations rather than disabling rules to pass the check. See [README.md](README.md#checks) for build and test commands.
