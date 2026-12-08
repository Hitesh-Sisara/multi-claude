# Multi Claude website

The marketing and docs site for [Multi Claude](https://multi-claude.sisara.in), built with
[vinext](https://github.com/cloudflare/vinext) (the Next.js App Router API on Vite) and deployed as
a Cloudflare Worker named `multi-claude-website` on the custom domain `multi-claude.sisara.in`.
The old domain, `seatbay.sisara.in` (the app's 1.0 name), is attached to the same Worker and
`proxy.ts` (Next.js middleware under its current name) answers every request on it with a 301 to the same path on `multi-claude.sisara.in`.

Every route is prerendered to static HTML at build time and served from Workers static assets.
There are no cookies, no analytics and no external font or script requests; the FAQ and the mobile
menu use native `<details>`.

## Pages

| Path | What it is |
| --- | --- |
| `/` | Landing: hero with the Dock illustration, features, how it works, API instances, backups, `open -n` comparison, install, guides, FAQ |
| `/docs` | The guide: install, instances, sign-in, API instances, backups and S3/R2, schedule, safe updates, health, other Mac, CLI reference, files, uninstall, troubleshooting |
| `/guides` | Index of the how-to guides |
| `/guides/run-multiple-claude-accounts-on-mac` | Step-by-step: a second Claude account in its own instance |
| `/guides/claude-desktop-api-key-gateway` | Third-party inference: an API key or gateway next to a subscription |
| `/guides/back-up-claude-desktop` | What to back up, by hand or automatically, and restoring |
| `/guides/claude-desktop-user-data-dir` | How `--user-data-dir` works, where `open -n` falls short, how Multi Claude fixes it |
| `/alternatives` | Comparison with Parall, claude-desktop-profiles and the other tools (dated; facts from each project's README or site) |
| `/privacy` | The app collects nothing; the site uses no cookies or analytics |
| 404 | `app/not-found.tsx` |

`sitemap.xml`, `robots.txt` and `manifest.webmanifest` are generated from `app/`. Per-page
metadata (title, description, canonical, Open Graph, Twitter card) comes from `pageMeta()` in
`lib/seo.ts`; JSON-LD (SoftwareApplication, SoftwareSourceCode, FAQPage, HowTo, TechArticle,
BreadcrumbList, WebSite) is built there too. Site-wide values (URLs, download link, version, author,
IndexNow key) live in `lib/site.ts`, the FAQ and command-line reference in `lib/content.ts`, and the
list of guides in `lib/guides.ts` (the index, sitemap and "related" links read it).

Static files in `public/` that are written by hand: `llms.txt` and `llms-full.txt` (a summary and a
full reference for AI assistants; update them when features change) and the IndexNow key file
`<indexNowKey>.txt`.

The comparison on `/alternatives` is dated ("as of …"). Re-check each project's README before
changing a cell, and mark anything a project doesn't state as "—".

## Develop

Node 24 and pnpm.

```sh
pnpm install
pnpm dev             # vite dev server with HMR
pnpm typecheck       # tsc --noEmit
pnpm build           # production build, prerenders every route into dist/
pnpm start           # serve the built Worker locally with wrangler (workerd) on http://localhost:8787
```

## Deploy

```sh
pnpm install
pnpm build
CLOUDFLARE_API_TOKEN=… pnpm run deploy    # vinext-cloudflare deploy --config dist/server/wrangler.json
```

`wrangler.jsonc` attaches the Worker to `multi-claude.sisara.in` and `seatbay.sisara.in` as custom
domains (`workers_dev` is off), so the `sisara.in` zone must be on the same Cloudflare account.
Cloudflare creates the DNS records and certificates on the first deploy; delete any existing A, AAAA
or CNAME record for either name first. If the old `seatbay-website` Worker still holds
`seatbay.sisara.in`, remove that custom domain from it (or delete the Worker) before deploying.

Check it afterwards:

```sh
curl -sI https://multi-claude.sisara.in | head -5
curl -sI https://seatbay.sisara.in/docs | grep -i -E '^(HTTP|location)'   # 301 to multi-claude.sisara.in/docs
curl -s https://multi-claude.sisara.in/robots.txt
curl -s https://multi-claude.sisara.in/sitemap.xml
```

Then tell search engines about the new pages with IndexNow (the key is `indexNowKey` in
`lib/site.ts`, served at `/<key>.txt`):

```sh
curl -s -X POST https://api.indexnow.org/indexnow -H 'Content-Type: application/json' -d '{
  "host": "multi-claude.sisara.in",
  "key": "<indexNowKey>",
  "keyLocation": "https://multi-claude.sisara.in/<indexNowKey>.txt",
  "urlList": ["https://multi-claude.sisara.in/", "https://multi-claude.sisara.in/alternatives"]
}'
```

## Icons and the Open Graph image

`public/multi-claude-icon.svg` and `public/multi-claude-mark.svg` are the logo (three coloured tiles
numbered 1, 2 and 3). The PNGs and `favicon.ico` in `public/` are rendered from those and from
`design/*.svg` by `scripts/render-icons.sh` (needs `rsvg-convert` and ImageMagick). They are
committed, so run it only when the artwork changes:

```sh
pnpm icons
```

## Notices

Multi Claude is an independent open-source project and is not affiliated with, endorsed by or
sponsored by Anthropic. "Claude" is a trademark of Anthropic, PBC. The site uses no Anthropic or
Claude logos or artwork; every illustration is drawn in HTML, CSS and SVG for this site.
