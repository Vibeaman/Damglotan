# Damglotan Properties

Standalone site (TanStack Start + React + Tailwind). Every page is pre-rendered to static HTML.

## Run locally
```sh
npm install
npm run dev        # http://localhost:8080
```

## Build
```sh
npm run build      # output: dist/client (static files)
```

## Deploy
- **Vercel**: import the repo. `vercel.json` is already set. Add env var `SITE_URL=https://your-domain.com` once you have a custom domain (otherwise the Vercel production domain is used).
- **Netlify**: import the repo. `netlify.toml` is already set. Uses the site URL automatically, or set `SITE_URL`.
- **Anywhere else**: build with `SITE_URL=https://your-domain.com npm run build` and upload `dist/client`.

`SITE_URL` matters: link previews (WhatsApp, X, Facebook) need the full URL of `/og-image.jpg` (the logo).

## Editing
Business details, prices, properties and amenities live in `src/lib/site.ts`.
Enquiry forms send the visitor's details straight to WhatsApp (no database).
