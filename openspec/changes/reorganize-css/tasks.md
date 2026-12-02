# Tasks

## 1. Reorganize styles by ownership

- [x] 1.1 Move the existing rules to the files listed in `design.md` and replace the body of `src/theme.css` with ordered imports, leaving `src/main.jsx` unchanged. Compare the moved rules against the original working-tree stylesheet to confirm that selectors, declarations, media conditions, and keyframes are retained once and that order-sensitive overrides still win.
- [x] 1.2 Update the stylesheet map in `AGENTS.md` to point to the entry point, shared foundations, and co-located styles. Check the paths against the files and keep the guide and `/design` sharing the production styles.
- [x] 1.3 Run `npm run lint:css` and confirm all new stylesheets pass the existing configuration without exceptions or dependency changes.

## 2. Verify both routes

- [x] 2.1 Run `npm test`, then `npm run build` and `npm run test:browser` with the test contact environment from `README.md`. Confirm coverage passes for desktop and narrow layouts, navigation and header offsets, keyboard focus and button states, shared design specimens, and reduced motion.
- [x] 2.2 Review `/` and `/design` against the pre-refactor site at narrow and wide widths, checking the hero typography and header Contact button spacing as explicit cascade spot checks. Confirm no visible differences from moving the rules.
