// Writes <id>.html in the repo root for every run in generations.js. GitHub Pages serves it as https://aivora.dev/<id>.
// The deploy workflow runs this, so the pages are not in Git.
//
// Link previews are made by crawlers that don't run JavaScript, so the preview tags must be in the HTML itself.
// Each page is a copy of index.html with the tags of that scene. The gallery in it opens the scene from the address.

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";

const SITE = "https://aivora.dev/";
const MAX_DESCRIPTION = 75;
const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const window = {};
runInNewContext(readFileSync(join(root, "generations.js"), "utf8"), { window });
const { prompts, models } = window.GALLERY;

const escapeHtml = (text) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

const galleryPage = readFileSync(join(root, "index.html"), "utf8");

function sharePage({ id, title, description, image }) {
  const tags = {
    'name="description"': description,
    'property="og:title"': title,
    'property="og:description"': description,
    'property="og:url"': SITE + id,
    'property="og:image"': image,
    'property="og:image:width"': "960",
    'property="og:image:height"': "540",
    'property="og:image:alt"': title,
  };
  let page = replaceOnce(galleryPage, /<title>.*<\/title>/g, `<title>${escapeHtml(title)} · Aivora</title>`);
  for (const [name, content] of Object.entries(tags)) {
    page = replaceOnce(page, new RegExp(`<meta ${name} content="[^"]*" />`, "g"), `<meta ${name} content="${escapeHtml(content)}" />`);
  }
  return page;
}

// Stops the deployment when index.html no longer has the tag, instead of publishing the wrong preview.
function replaceOnce(text, pattern, replacement) {
  const count = text.match(pattern)?.length ?? 0;
  if (count !== 1) throw new Error(`Expected ${pattern} once in index.html, found ${count}`);
  return text.replace(pattern, () => replacement);
}

const pages = new Map();
for (const { name, generations = {} } of models) {
  for (const [promptId, runs] of Object.entries(generations)) {
    const prompt = prompts.find((other) => other.id === promptId);
    for (const { id, run, description, thumbnail = "thumbnail.jpg" } of runs) {
      if (!/^\d{4}$/.test(id) || pages.has(id)) throw new Error(`Invalid or duplicate id ${id}: ${name}, ${promptId}`);
      if (!description) throw new Error(`Missing description for id ${id}: ${name}, ${promptId}`);
      if (description.length > MAX_DESCRIPTION) {
        throw new Error(`Description of id ${id} has ${description.length} characters, the maximum is ${MAX_DESCRIPTION}`);
      }
      const file = ["generations", name, promptId, `run-${run}`, ...thumbnail.split("/")];
      if (!existsSync(join(root, ...file))) throw new Error(`Missing thumbnail: ${file.join("/")}`);
      pages.set(
        id,
        sharePage({
          id,
          title: [name, prompt?.title ?? promptId, runs.length > 1 && `run ${run}`].filter(Boolean).join(" · "),
          description,
          image: SITE + file.map(encodeURIComponent).join("/"),
        }),
      );
    }
  }
}

for (const [id, html] of pages) writeFileSync(join(root, `${id}.html`), html);
console.log(`Wrote ${pages.size} share pages`);
