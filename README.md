# Laendrun Tools

A page with one card per tool. Each card links to the tool's own site.
There is no build step and no dependency. Only the interesting finds need a server, which is `worker.js`.

## Add or change a tool

Edit `tools.js`. Each tool is one block; the fields are explained at the top of the file.
Pictures go in `art/` as SVG (360 x 320 works well) and are optional.
A search box and filter buttons appear by themselves from seven tools on. The buttons are the tags that at least two tools share.

## Add or change a story

A card with a `story` key links to `story.html?tool=<key>`, which tells why the tool exists.
The texts are in `stories.js` and the screenshots in `stories/`. Use sample data in the screenshots, because the site is public.

## Add or change an interesting find

Sign in at [tools.laendrun.ch/admin](https://tools.laendrun.ch/admin). Changes show on [/finds](https://tools.laendrun.ch/finds) at once.

The entries are in the `finds` table of the D1 database `toolbox`. The site creates the table by itself, with two first entries.
Other small tools can use the same database: give them the same `d1_databases` block, and start their table names with the tool's name.

The password is the secret `ADMIN_PASSWORD` of the Worker, under Settings > Variables and Secrets in Cloudflare. Use a long random one.
Until it is set, nobody can sign in. Changing it signs every device out.

## Look at it locally

Open `index.html` in a browser. For the finds, write `ADMIN_PASSWORD=something` in a file called `.dev.vars`, run `npx wrangler@4 dev`
and open the address it prints. It uses a database on your computer, not the real one.

Run the tests of `worker.js` with `node --test` (Node 22.13 or newer).

## Publishing

Cloudflare publishes the site as a Worker that serves these files. `wrangler.jsonc` holds the name,
the folder, the database and the tools.laendrun.ch domain. `.assetsignore` lists the files that stay out of the public site.
Every push to `main` goes live.

The font is Gabarito, under the SIL Open Font License (`fonts/OFL.txt`).
