# Shared resources

Libraries and fonts that the scenes in `generations/` load, kept here once instead of fetched from a CDN. The scenes work offline, and no visitor data goes to Google or a CDN.

A scene folder is always four levels below the repo root (`generations/<model>/<prompt>/run-<number>/`), so a scene reaches this folder through `../../../../shared/`. Keep that path relative: an absolute `/shared/` breaks when the site is served from a subfolder. Serve the repo root to open a scene that uses it.

## Three.js

`three/<version>/` holds only the files the scenes use, in the same layout as the npm package. The full package is about 21 MB per version. A scene's import map keeps its own entries, swaps the CDN prefix, and points `three` at the minified build when the npm package has one:

```html
<script type="importmap">
{ "imports": {
  "three": "../../../../shared/three/0.170.0/build/three.module.min.js",
  "three/addons/": "../../../../shared/three/0.170.0/examples/jsm/"
} }
</script>
```

This works for scenes that used jsDelivr (`https://cdn.jsdelivr.net/npm/three@<version>/`) or unpkg (`https://unpkg.com/three@<version>/`).

To add a version or an addon:

1. `npm pack three@<version>` in a temporary folder and extract it.
2. Copy the files the scene imports into `three/<version>/`, with their paths kept. Then copy every file those import with a relative path (`./…`, `../…`), and keep going until nothing new comes up. For example, `three.module.min.js` in 0.180 needs `three.core.min.js` (0.170 has no core file), and `UnrealBloomPass.js` needs `Pass.js` and two shaders.
3. Copy the package's `LICENSE` into `three/<version>/`.

Use `three.module.min.js` when the npm package ships it, even if the scene asked for `three.module.js`, so each version is here only once. three 0.187.0 and 0.188.0 ship none. jsDelivr makes a `.min.js` on request even then, but don't keep a CDN-generated copy: point the scene at the unminified file.

## Fonts

`fonts/<family>/` has one CSS file per face (`400.css`, `500.css`, `400-italic.css`), the woff2 files they use, and the family's `OFL.txt`. A scene links exactly the faces it asked Google Fonts for. This matters: with more faces declared, the browser picks different weights than the scene got from Google.

A Google Fonts link such as

```html
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600&family=Inter:wght@300&display=swap" rel="stylesheet">
```

becomes one link per face, and its `preconnect` links go:

```html
<link rel="stylesheet" href="../../../../shared/fonts/cinzel/400.css">
<link rel="stylesheet" href="../../../../shared/fonts/cinzel/600.css">
<link rel="stylesheet" href="../../../../shared/fonts/inter/300.css">
```

In a CSS `@import url("https://fonts.googleapis.com/…")`, use one `@import` per face in the same way. A family with no weights listed (`family=Marcellus`) is `400.css`, and `ital` `1` adds `-italic`.

To add a family or a face:

1. Fetch `https://fonts.googleapis.com/css2?family=<family and faces>&display=swap` with a current Chrome User-Agent, so Google returns woff2.
2. Keep the `/* latin */` and `/* latin-ext */` blocks. Download their woff2 files into `fonts/<family>/`, named `<family>-<weight or range>[-italic]-<subset>.woff2`. A variable font uses one file for several weights, so a range name like `cinzel-400-700-latin.woff2` is fine.
3. Write the blocks for each face to `<weight>[-italic].css`, with `src: url(./<file>.woff2)`. Keep `font-display: swap` and the `unicode-range`.
4. Add `OFL.txt` from `https://raw.githubusercontent.com/google/fonts/main/ofl/<family, lowercase, no spaces>/OFL.txt`.

`im-fell-double-pica` is the exception: it has the full font files that Claude Opus 5.6 forest run-1 shipped, not Google's subsets. That scene declares its own `@font-face` (`Fell`) on those files.
