// Cloudflare Worker for uksalarytools.co.uk. Serves the static export (ASSETS binding)
// and, when a page does not exist, applies the same 301 rules as functions/_middleware.js.
import { redirectFor } from "./redirect-rules.mjs";

export default {
  async fetch(request, env) {
    const res = await env.ASSETS.fetch(request);
    if (res.status !== 404) return res;

    const url = new URL(request.url);
    const target = redirectFor(url.pathname);
    if (!target) return res;
    return Response.redirect(new URL(target + url.search, url.origin).toString(), 301);
  },
};
