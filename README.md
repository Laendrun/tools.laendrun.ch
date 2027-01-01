# Laendrun Tools

A static page with one card per tool. Each card links to the tool's own site.
There is no build step and no dependency.

## Add or change a tool

Edit `tools.js`. Each tool is one block; the fields are explained at the top of the file.
Pictures go in `art/` as SVG (360 x 320 works well) and are optional.
A search box and filter buttons appear by themselves from seven tools on. The buttons are the tags that at least two tools share.

## Add or change a story

A card with a `story` key links to `story.html?tool=<key>`, which tells why the tool exists.
The texts are in `stories.js` and the screenshots in `stories/`. Use sample data in the screenshots, because the site is public.

## Look at it locally

Open `index.html` in a browser.

## Publishing

Cloudflare publishes the site as a Worker that only serves these files. `wrangler.jsonc` holds the name,
the folder and the tools.laendrun.ch domain. `.assetsignore` lists the files that stay out of the public site.
Every push to `main` goes live.

The font is Gabarito, under the SIL Open Font License (`fonts/OFL.txt`).
