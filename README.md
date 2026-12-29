# Laendrun Tools

A static page with one card per tool. Each card links to the tool's own site.
There is no build step and no dependency.

## Add or change a tool

Edit `tools.js`. Each tool is one block; the fields are explained at the top of the file.
Pictures go in `art/` as SVG (360 x 320 works well) and are optional.
A search box appears by itself from seven tools on.

## Look at it locally

Open `index.html` in a browser.

## Publish on Cloudflare Pages

Connect the repository with no build command and `/` as the output directory,
or upload the folder. Then add `tools.laendrun.ch` under the project's custom domains.

The font is Gabarito, under the SIL Open Font License (`fonts/OFL.txt`).
