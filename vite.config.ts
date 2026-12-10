import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";

// Public site URL, used for absolute link-preview (og:image) URLs.
// Set SITE_URL (e.g. https://damglotan.com) in your host's env vars.
// On Vercel it falls back to the production domain automatically.
const env = process.env;
const vercelUrl = env["VERCEL_PROJECT_PRODUCTION_URL"];
const siteUrl = (
  env["SITE_URL"] ||
  env["VITE_SITE_URL"] ||
  (vercelUrl ? `https://${vercelUrl}` : "") ||
  env["URL"] || // Netlify
  ""
).replace(/\/$/, "");

export default defineConfig({
  define: { __SITE_URL__: JSON.stringify(siteUrl) },
  server: { port: 8080 },
  plugins: [
    tsConfigPaths(),
    tanstackStart({
      // Pre-render every page to static HTML so link previews work on any static host.
      prerender: { enabled: true, crawlLinks: true, failOnError: true },
    }),
    viteReact(),
    tailwindcss(),
  ],
});
