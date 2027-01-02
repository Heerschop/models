// Writes <id>.html in the repo root for every run in generations.js. GitHub Pages serves it as https://aivora.dev/<id>.
// The deploy workflow runs this, so the pages are not in Git.
//
// Link previews are made by crawlers that don't run JavaScript and never receive the part of a URL after the #.
// So each scene has a small page of its own, with its own thumbnail. It sends visitors on to the viewer.

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";

const SITE = "https://aivora.dev/";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const window = {};
runInNewContext(readFileSync(join(root, "generations.js"), "utf8"), { window });
const { prompts, models } = window.GALLERY;

const escapeHtml = (text) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

function sharePage({ id, title, description, image }) {
  const [safeTitle, safeDescription] = [title, description].map(escapeHtml);
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <!-- Made by scripts/share-pages.mjs, don't edit. -->
    <script>
      location.replace("./" + location.search + "#${id}");
    </script>
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="${safeDescription}" />
    <meta name="theme-color" content="#0c0d0f" />
    <meta property="og:site_name" content="Aivora" />
    <meta property="og:title" content="${safeTitle}" />
    <meta property="og:description" content="${safeDescription}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${SITE}${id}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="960" />
    <meta property="og:image:height" content="540" />
    <meta property="og:image:alt" content="${safeTitle}" />
    <meta name="twitter:card" content="summary_large_image" />
    <title>${safeTitle} · Aivora</title>
    <link rel="icon" href="./favicon.svg" type="image/svg+xml" />
    <style>
      html { color-scheme: dark; background: #09090b; }
      a { color: #f4f1ea; }
    </style>
  </head>
  <body>
    <noscript><a href="./#${id}">${safeTitle}</a></noscript>
  </body>
</html>
`;
}

const pages = new Map();
for (const { name, generations = {} } of models) {
  for (const [promptId, runs] of Object.entries(generations)) {
    const prompt = prompts.find((other) => other.id === promptId);
    for (const { id, run, thumbnail = "thumbnail.jpg" } of runs) {
      if (!/^\d{4}$/.test(id) || pages.has(id)) throw new Error(`Invalid or duplicate id ${id}: ${name}, ${promptId}`);
      const file = ["generations", name, promptId, `run-${run}`, ...thumbnail.split("/")];
      if (!existsSync(join(root, ...file))) throw new Error(`Missing thumbnail: ${file.join("/")}`);
      pages.set(
        id,
        sharePage({
          id,
          title: [name, prompt?.title ?? promptId, runs.length > 1 && `run ${run}`].filter(Boolean).join(" · "),
          description: prompt?.description ?? "The same prompt given to different AI coding models.",
          image: SITE + file.map(encodeURIComponent).join("/"),
        }),
      );
    }
  }
}

for (const [id, html] of pages) writeFileSync(join(root, `${id}.html`), html);
console.log(`Wrote ${pages.size} share pages`);
