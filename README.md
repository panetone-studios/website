# Panetone Studios

Studio homepage and live design-system reference. Read [the design guide](docs/design-system.md) before changing the UI.

## Local preview

```sh
npm ci
npm run dev
```

The homepage at `/` introduces the studio and HexaBit. The live design reference is at `/design`. The header’s Contact link scrolls to the footer on either route.

The footer email link uses `panetonestudios@gmail.com` by default. Set `VITE_STUDIO_EMAIL` in `.env.local` or the build environment to override it. Set `VITE_STUDIO_INSTAGRAM` to the studio’s verified Instagram profile URL to show the Instagram link. The site has no contact form and does not send or store messages.

## Editing site copy

English (`en-US`) is the default; Brazilian Portuguese (`pt-BR`) is available from the header selector. Edit `src/locales/<locale>/editorial.json` for studio and HexaBit descriptions, and `src/locales/<locale>/ui.json` for interface labels, accessibility text, and page metadata. Update both locales when adding copy. Keep interpolation placeholders such as `{{count}}` intact, and update both `_one` and `_other` entries for bite counts. Studio and game names, contact settings, and media stay in `src/content.js`. The written design guide in `docs/design-system.md` remains in English.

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

The reserved `.test` address exercises the footer email override. To verify the optional Instagram link, supply `VITE_STUDIO_INSTAGRAM` to both the build and the browser tests. Do not publish a build with test contact details.

## Static hosting

Build with `npm run build` and publish `dist/`. Serve existing assets normally and configure the host to internally rewrite `/design` to `/index.html` with status 200, preserving the requested URL. A standard SPA fallback can also cover `/design`. Verify that navigating to `/design` directly, refreshing it, and opening it from the homepage footer all work on the host.

Before publishing, rebuild without any test contact overrides and review the copy and any media with the studio. `npm run preview` serves the build for local verification only.
