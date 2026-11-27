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

The Products screen supports live per-account Firestore products (create, search, edit, and delete). Dashboard figures and the other shop modules remain preview/placeholders.

## Public website and app routes

The public StockNest website is available at `/`, with feature, about and contact sections. Visitors can use `/register` to create an account with Email/Password or Google, `/login` to sign in, and `/forgot-password` to request a reset email. After authentication, the app opens at `/dashboard`; the dashboard navigation and footer are kept separate.

## Sign in

In Firebase Console, enable **Authentication → Sign-in method → Email/Password** and **Google**, then add your deployed domain to the authorized domains. Visitors can sign in or register with email/password or Google. Google uses a popup on desktop and a redirect on mobile browsers.

Products are stored under `users/{uid}/products/{productId}`, so each authenticated account can access only its own catalog. The repository includes the matching `firestore.rules` and `firebase.json`. Deploy the rules before using Products:

```sh
npx firebase-tools deploy --only firestore:rules --project stocknest-local-shop
```

The rules let normal users access only their own products and let admins access product catalogs across shops; non-product paths remain denied. Extend and review the rules as additional modules are implemented. Push notifications are deferred and are not enabled by this release.

## Demo account roles

Create the demo user and admin accounts through `/register` or Firebase Console; this app does not ship with public demo passwords. Admin status is a Firebase custom claim (`role: "admin"`), not a client-editable profile field. An admin can view and manage product catalogs across shops; user authentication accounts themselves are not managed in the app.

To grant a role, use a trusted machine with Firebase Admin SDK credentials (Application Default Credentials or `GOOGLE_APPLICATION_CREDENTIALS`) and set the project ID. Never commit service-account credentials:

```sh
export FIREBASE_PROJECT_ID=stocknest-local-shop
npm run set-user-role -- admin@example.com admin
npm run set-user-role -- user@example.com user
```

Replace the example addresses with accounts that already exist in your Firebase project. Admins must sign out and sign back in after a role change. Deploy the updated Firestore rules after assigning roles.

Set the `VITE_FIREBASE_*` values from `.env.example` in `.env.local` for local use and in the Cloudflare build environment for deployment. Firebase Analytics initializes on supported browsers when a Measurement ID is provided. The **Remember me** checkbox selects persistent or session-only sign-in. **Forgot password?** sends Firebase’s password-reset email. The landing page's Privacy and Terms links are preview information; publish reviewed policies before inviting users to share real shop data.

## Deploy to Cloudflare Workers

This is a static React/Vite single-page app served with Workers Static Assets. In the Cloudflare Workers build settings, use:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Node.js: `24.21.0` (matches `.nvmrc`)

The [Wrangler configuration](./wrangler.jsonc) deploys `dist` and enables SPA fallback for unmatched navigation paths. Do not add a catch-all `_redirects` rule to `/index.html`; Workers validates that file and can reject self-matching rules as infinite loops. No `_redirects` file is needed for React Router routes.

Add the `VITE_FIREBASE_*` values from `.env.example` to the Cloudflare build environment. These are Firebase web client settings and are embedded in the public build; never add Firebase Admin credentials or service-account keys. Without the required Auth values, the public landing page remains available, but sign-in and registration are unavailable and the dashboard remains protected.

## Install StockNest

StockNest is installable as a PWA on supported browsers. Android Chrome uses its native install prompt when the browser signals eligibility; iPhone and iPad users get Safari “Add to Home Screen” instructions instead. The install card can be dismissed and opened again from **More → Settings**. The production build generates a precache manifest so the service worker caches the app shell and bundled assets for offline use.

PWA installation and service workers require HTTPS in production; `localhost` is also treated as a secure context during development. The manifest and StockNest icons are served from `public/`.

## Scripts

- `npm run dev` starts the development server.
- `npm run build` creates the production build.
- `npm run lint` runs ESLint.
- `npm run preview` serves the production build locally.
# stocknest-local-shop-management
