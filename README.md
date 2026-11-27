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

## Deploy to Cloudflare Workers

This is a static React/Vite single-page app served with Workers Static Assets. In the Cloudflare Workers build settings, use:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Node.js: `24.21.0` (matches `.nvmrc`)

The [Wrangler configuration](./wrangler.jsonc) deploys `dist` and enables SPA fallback for unmatched navigation paths. Do not add a catch-all `_redirects` rule to `/index.html`; Workers validates that file and can reject self-matching rules as infinite loops. No `_redirects` file is needed for React Router routes.

If Firebase is configured, add the six `VITE_FIREBASE_*` values from `.env.example` to the Cloudflare build environment. These are Firebase web client settings and are embedded in the public build; never add Firebase Admin credentials or service-account keys. Without these values, the site still builds, but Firebase-backed features remain unavailable and the dashboard uses preview data.

## Scripts

- `npm run dev` starts the development server.
- `npm run build` creates the production build.
- `npm run lint` runs ESLint.
- `npm run preview` serves the production build locally.
# stocknest-local-shop-management
