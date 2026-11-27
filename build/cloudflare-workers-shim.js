// Stand-in for Cloudflare's `cloudflare:workers` module in the Vercel (Nitro) build.
//
// Only src/lib/error-capture.server.js imports it, and that file is managed by Base44, so it
// is left untouched. It uses `env` to list the secrets that must be scrubbed from an error
// report and `waitUntil` to keep the report alive after the response. On Vercel there are no
// Cloudflare bindings, so the scrub list is empty and the post-response report is dropped.
// Nothing the website renders or sends depends on either export.
export const env = {};

export function waitUntil() {}