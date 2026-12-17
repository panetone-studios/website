# Panetone Studios

Studio homepage and live design-system reference. Read [the design guide](docs/design-system.md) before changing the UI.

## Local preview

```sh
npm ci
npm run dev
```

The homepage at `/` introduces the studio and HexaBit. The live design reference is at `/design`. The header’s Contact link scrolls to the footer on either route.

The footer email link uses `panetonestudios@gmail.com` by default. Set `VITE_STUDIO_EMAIL` in `.env.local` or the build environment to override it. The contact column also links to [@panetonestudios on Instagram](https://www.instagram.com/panetonestudios/). The site has no contact form and does not send or store messages.

The adjacent copy button writes only the displayed email address when activated. If clipboard access is unavailable or denied, visitors can still select the address and copy it manually.

## Editing site copy

English (`en-US`) is the default; Brazilian Portuguese (`pt-BR`) is available from the header selector. Edit `src/locales/<locale>/editorial.json` for studio and HexaBit descriptions, and `src/locales/<locale>/ui.json` for interface labels, accessibility text, and page metadata. Update both locales when adding copy. Keep interpolation placeholders such as `{{count}}` intact, and update both `_one` and `_other` entries for bite counts. Studio and game names, contact settings, and media stay in `src/content.js`. The written design guide in `docs/design-system.md` remains in English.

The ordered footer project list and developer identity/URL also live in `src/content.js`. HexaBit links to the existing `/#hex` section. Our Manifesto, ATHID, and Zumbizim reserve `/#manifesto`, `/#athid`, and `/#zumbizim` for future sections; those sections are not implemented yet. Back to the top scrolls to the top of the current route.

## Checks

```sh
npx playwright install chromium
npm run lint:css
npm test
export VITE_STUDIO_EMAIL=studio@example.test
npm run build
npm run test:browser
unset VITE_STUDIO_EMAIL
```

The reserved `.test` address exercises the footer email override. Do not publish a build with test contact details.

## Static hosting

Build with `npm run build` and publish `dist/`. The build creates `design/index.html` so static hosts can serve direct visits and refreshes of `/design/` without SPA rewrites. When adding a route in `src/main.jsx`, add its static entry point in `scripts/build-static-routes.js` too. Verify that opening the design reference directly, refreshing it, and opening it from the homepage footer all work on the host.

Before publishing, rebuild without any test contact overrides and review the copy and any media with the studio. `npm run preview` serves the build for local verification only.

### GitHub Pages

The deployment target is [`panetone-studios/website`](https://github.com/panetone-studios/website), published at <https://panetone-studios.github.io/website/>. `.github/workflows/deploy-pages.yml` builds and deploys pushes to `master` (the application branch, separate from the repository's initial `main` branch).

In the repository's **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source. If the `github-pages` environment restricts deployment branches, allow `master` under **Settings → Environments → github-pages**. Push the workflow and application changes to `master` to deploy; later pushes redeploy automatically.

The workflow builds with `--base=/website/`. Vite prefixes assets with this path and React Router uses the same base for navigation. For local verification of this deployment build:

```sh
npm run build -- --base=/website/
npm run preview
```

Open `/website/` and `/website/design/` on the preview server. A plain `npm run build` continues to serve the app at `/` for other hosts and the existing browser checks.
