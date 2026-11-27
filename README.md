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

## Scripts

- `npm run dev` starts the development server.
- `npm run build` creates the production build.
- `npm run lint` runs ESLint.
- `npm run preview` serves the production build locally.
# stocknest-local-shop-management
