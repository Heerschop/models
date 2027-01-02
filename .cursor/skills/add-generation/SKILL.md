---
name: add-generation
description: Adds generated scenes to this comparison gallery. Use when asked to add, register, or publish more generations, models, or prompt runs, or when a new folder appears under generations/.
---

# Add a generation

A generation is one model's result for one prompt, stored at `generations/<model>/<prompt>/run-<number>/`. The first result is `run-1`. Another result of the same model for the same prompt is `run-2`, and so on. The number only tells runs apart, a later run is not a better one. The gallery reads `generations.js`. Do not change generated scene code except to fix paths that would break on GitHub Pages and to load Three.js and fonts from `shared/` instead of a CDN.

## Find what to add

Compare folders under `generations/` with the `models` list in `generations.js`, which nests runs as model > prompt > runs. Add every `<model>/<prompt>/run-<number>` folder with a scene that is missing from that list, unless the user named specific ones.

If the scene is not in the repo yet, put it in `generations/<model>/<prompt>/run-<number>/` first. Folder names must match the model's `name`, the prompt id and the `run` value.

## Make the scene load from the gallery

The site is served from the repo root, including on GitHub Pages under `/models/`.

- Asset URLs must be relative (`./assets/...`). Absolute paths such as `/assets/...` fail unless that folder is the server root. Fix only those paths.
- If the page is not `index.html`, keep the filename and set `entry` in the manifest. The gallery URL-encodes the name.
- Leave usage screenshots, context charts, and other notes out of the gallery. Do not use them as thumbnails.

## Load Three.js and fonts from shared/

Scenes load nothing from the internet. Search the scene's HTML, JS and CSS for `cdn.jsdelivr.net`, `unpkg.com`, `fonts.googleapis.com` and `fonts.gstatic.com`. Ignore URLs inside comments.

- Three.js: in the import map, replace the CDN prefix `https://cdn.jsdelivr.net/npm/three@<version>/` or `https://unpkg.com/three@<version>/` with `../../../../shared/three/<version>/`, and keep the rest of each entry. The exception is `build/three.module.js`: point it at `build/three.module.min.js` when the npm package ships that file, so each version is in `shared/` only once. If npm has no minified build (0.187.0 and 0.188.0), use `build/three.module.js`, even when the scene asked for `.min.js`.
- Google Fonts: remove the `preconnect` links. Replace the stylesheet link, or a CSS `@import`, with one per face the URL asks for: `../../../../shared/fonts/<family>/<weight>[-italic].css`. Link only those faces, not all the family has, or the scene renders different weights.
- If a version, addon, family or face is missing from `shared/`, add it as `shared/README.md` describes. Use the exact version the scene asked for.
- Also move a Three.js copy or Google font the scene ships itself (a `vendor/` folder, for example) into `shared/` when it is an unmodified release file. Compare it with the npm package first, and leave custom bundles in the scene.

## Thumbnail

Capture the running scene, not a title card, loader, or usage screenshot.

1. Serve the repo root: `python3 scripts/serve.py`
2. Open the scene. If it waits on a start button, start it. If it supports `?autoplay`, that is fine for the capture only.
3. Wait until the subject is visible and any title card has faded.
4. Save `generations/<model>/<prompt>/run-<number>/thumbnail.jpg`, 16:9, about 960x540. Crop letterbox bars and on-screen controls when they would dominate the card.

## README

Copy the structure of an existing file such as `generations/Grok 4.7/dragon/run-1/README.md`. The title is `# <model> · <prompt>`, with ` · run 2` added for a second run. Keep the serve command, then a Usage table with Effort, Tokens used, and Compactions. If the scene uses `shared/`, write "Serve the repo root, then open <http://localhost:8080/generations/…/> in a browser:" with the scene's URL-encoded path (and its entry file when that isn't `index.html`), as in `generations/Claude Opus 5.6/dragon/run-1/README.md`.

Compactions is how often the session was compacted. Tokens used counts every context window: the size before each compaction plus the final size. In a Claude Code transcript (`~/.claude/projects/<folder>/<session-id>.jsonl`), each compaction is a `compact_boundary` entry with the size before it in `preTokens`. Ignore a compaction after the last assistant message, it did not affect the result. Use `1+` when it compacted but the count is unknown.

Use `-` for a value that was not recorded. Do not invent token counts, compactions or effort. Take usage from the user, a usage screenshot they provided, or notes already in the folder.

## Manifest and root README

In `generations.js`, find the model in `models` and add the run to the list under its prompt. Keep the prompts within a model in the same order as `prompts`.

```js
{
  id: "02",
  name: "Claude Opus 5.5",
  generations: {
    mantion: [{ id: "0032", run: 1, effort: "extra high", tokens: "~510.5K", compactions: 1, description: "A wandering soul drifts through six rooms of a snowbound mansion to find its way home." }],
  },
},
```

If the model is new, add it to `models`. Cards appear in the order of that list, best to worst as described in the comment at the top of the file, so put it in its place there and not simply at the end. Give it the next free two-digit `id`, whatever its place in the list. Filter links use it (`https://aivora.dev/?models=00,01`), so never change or reuse one.

`id`, `run` and `description` are required for a run. The `id` is its link (`https://aivora.dev/0000`): take the next free number, and never change or reuse one. `grep -oP 'id: "\K\d{4}' generations.js | sort | tail -1` prints the highest one in use. For a second run, add one with `run: 2` directly below run 1, because the gallery shows runs in list order on one card. Include `entry` when the page is not `index.html`. Leave out `compactions` when it is unknown, because `0` means it never compacted. Include `conversation` only when a message count was recorded.

The viewer shows the `description` above the scene, and it is the text in the preview when someone shares the run's link. Write one sentence of at most about 100 characters that says what this scene shows, so it differs from the model's other runs and from the prompt's own `description`. Watch the scene first, and describe only what is in it. Don't judge the quality.

If the prompt is new, add it to `prompts` with the prompt text from the root `README.md` and a one-sentence `description` of what it asks for.

In the root `README.md`, add a row to that prompt's usage table. Name a second run `<model> (run 2)`. Create the table if the prompt is new. Match the columns already used there.

## Check

Serve the repo root with `python3 scripts/serve.py` and open the gallery.

- The new card shows its thumbnail, model name, and usage.
- Opening it loads the scene, and the viewer shows the same usage.
- The scene makes no request to another host: in DevTools, Network shows only localhost, and the console shows no failed module or font loads.
- A new prompt gets its own section.
- `node scripts/share-pages.mjs` runs without errors. The deployment runs it to give each link its own preview image, and fails if it does. Git ignores the pages it writes.
- Existing cards still open.

Do not commit or push unless asked.
