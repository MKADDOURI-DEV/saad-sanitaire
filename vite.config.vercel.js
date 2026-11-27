import { fileURLToPath } from "node:url";
import base44 from "@base44/vite-plugin";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";

const CLOUDFLARE_WORKERS_SHIM = fileURLToPath(
  new URL("./build/cloudflare-workers-shim.js", import.meta.url),
);

// `cloudflare:workers` only exists on Cloudflare, and src/lib/error-capture.server.js (a Base44
// managed file) imports it. Resolving it to a stand-in keeps that file untouched and keeps the
// Vercel build from failing on an unresolvable module.
const cloudflareWorkersShim = {
  name: "cloudflare-workers-shim",
  enforce: "pre",
  resolveId(id) {
    if (id === "cloudflare:workers") return CLOUDFLARE_WORKERS_SHIM;
  },
};

// Vercel build: the same app, the same Base44 plugin and the same entries as vite.config.js,
// except that Nitro replaces the Cloudflare Vite plugin. Nitro compiles the server bundle into a
// Vercel Function through the Build Output API (.vercel/output), instead of a Worker.
//
// `npm run build` still uses vite.config.js and still targets Cloudflare: that is the build the
// Base44 platform hosts and publishes, so it stays the default. Only `npm run build:vercel`
// uses this file.
export default defineConfig({
  plugins: [
    base44({
      hmrNotifier: true,
      navigationNotifier: true,
      analyticsTracker: true,
      visualEditAgent: true,
    }),
    cloudflareWorkersShim,
    tanstackStart({
      srcDirectory: "src",
      router: { entry: "router.jsx" },
      start: { entry: "start.js" },
      server: { entry: "server.js" },
    }),
    nitro({ preset: "vercel" }),
    react(),
  ],
});