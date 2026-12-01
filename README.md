# Panetone Studios

Studio homepage and live design-system reference. Read [the design guide](docs/design-system.md) before changing the UI.

## Local preview

```sh
npm ci
npm run dev
```

The homepage is at `/`; the design reference is at `/design`. The contact form and email link use `panetonestudios@gmail.com` by default. Set `VITE_STUDIO_EMAIL` in `.env.local` or your build environment only if you need to override this public address. The site does not send or store messages.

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

The reserved `.test` address exercises the contact address override. The browser contact test uses a temporary browser profile and a test mail handler that never sends a message. You can also run the test against the default address by building and testing without the override. Do not publish that test build.

## Static hosting

Build with `npm run build` and publish `dist/`. Serve existing assets normally and configure the host to internally rewrite `/design` to `/index.html` with status 200, preserving the requested URL. A standard SPA fallback can also cover `/design`. Verify that navigating to `/design` directly, refreshing it, and opening it from the homepage footer all work on the host.

Before publishing, rebuild without the test email override and review the copy and any media with the studio. `npm run preview` serves the build for local verification only.
