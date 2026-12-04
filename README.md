# ATC Aviation Weather — Public PWA

This is the public, installable PWA build of ATC Aviation Weather.

## Included
- `index.html` — application interface
- `app.js` and `style.css` — application logic and styling
- `manifest.json` and `sw.js` — PWA installation and offline cache
- PNG application icons

## GitHub Pages deployment
1. Upload the contents of this folder to the repository root (or configure Pages to use this folder).
2. In GitHub, open **Settings → Pages**.
3. Select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
4. Open the published HTTPS address in a supported browser.
5. Android: browser menu → Install app / Add to Home screen.
   iPhone/iPad: Safari Share → Add to Home Screen.
   Desktop: use the Install icon in Chrome or Edge when available.

## Advertisement privacy
The advertisement management interface, its server-side management endpoints, and its database administration SQL are intentionally excluded from this public package. The public app retains the advertisement display area and client-side display logic.

To display remotely managed ads, configure the public Supabase project URL and publishable/anon key through the app's supported configuration workflow. Never put a Supabase `service_role` key, database password, or other privileged secret in this public repository.

## Important
GitHub Pages is static hosting; it does not run `server.js` or provide `/api/*` server endpoints. The app's external data-source fallback behavior remains in the client. Verify live METAR/TAF and ad delivery after deployment.

This application is an information aid. Operational ATC decisions must follow approved official sources and procedures.
