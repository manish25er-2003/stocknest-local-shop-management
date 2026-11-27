# StockNest — Local Stock Shop Management

A mobile-first inventory workspace for physical retail shops.

## Getting started

Use Node.js 24.12 or newer, configure Firebase, and start the Vite development server:

```sh
nvm use
npm install
cp .env.example .env.local
# Add your Firebase web app settings to .env.local
npm run dev
```

The Firebase web configuration is public client configuration, not an Admin credential. Keep Firebase Authentication, Firestore, and Storage protected with the security rules deployed to your Firebase project. Never add service-account keys to this app.

Until Firebase is configured and the inventory phases are implemented, dashboard figures are clearly marked as preview data.

## Deploy to Cloudflare Pages

This is a static React/Vite app and does not require a Worker runtime. Create a Cloudflare Pages project from this repository with:

- Framework preset: React (Vite)
- Root directory: `/`
- Build command: `npm run build`
- Build output directory: `dist`
- Node.js: `24.21.0` (matches `.nvmrc`; Cloudflare Pages also supports `.nvmrc`)

Add the six `VITE_FIREBASE_*` values from `.env.example` in the Pages project’s environment-variable settings for both Production and Preview if Firebase is configured. These are Firebase web client settings and are embedded in the public build; never add Firebase Admin credentials or service-account keys. Without these values, the site still builds, but Firebase-backed features remain unavailable and the dashboard uses preview data.

Cloudflare Pages automatically serves this single-page app for direct navigation to React Router paths because the build does not include a top-level `404.html`. Do not add a catch-all `_redirects` rule to `/index.html`; Wrangler can reject it as an infinite loop.

## Scripts

- `npm run dev` starts the development server.
- `npm run build` creates the production build.
- `npm run lint` runs ESLint.
- `npm run preview` serves the production build locally.
# stocknest-local-shop-management
