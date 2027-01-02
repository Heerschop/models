---
title: "Scenes load Three.js and fonts from the shared folder, one CSS file per font face"
author: Bas
date: 2027-01-01
branch: self
cost: { minutes: 1, tokens: 1858 }
id: l-fcb6329b
scope: repo
status: active
src: agent
touches:
  - ".cursor/skills/add-generation/SKILL.md"
---

## Decided
- Three.js and Google Fonts are served from the repo's shared folder instead of jsDelivr, unpkg and Google, so scenes work offline and visitor IPs don't go to Google. Each Three.js version keeps only the files the scenes import plus what those import, in the npm layout. The full package is about 21 MB per version, so copying it whole was ruled out.
- Each font face has its own CSS file, and a scene links exactly the faces it asked Google for.
- Scenes that shipped an unmodified Three.js release or Google font in vendor/ were moved to the shared copy after comparing byte for byte with npm. Custom bundles, like the three.global.js in Claude Opus 5.6 forest run-1, stay in the scene.

## Tried and ruled out
- One CSS file per family, declaring every weight any scene asked for. Grok 4.6 dragon then rendered its text at 400 instead of 500: Google had served it only 500, and the browser fell back to that face. With extra faces declared, the browser picks a different weight. The probe caught it by comparing the loaded font faces before and after.

## Watch out
- npm's three 0.187.0 has no build/three.module.min.js. jsDelivr minified one on request, so a scene that asked for it now points at three.module.js.
- Scenes that use the shared folder need the repo root served. Their READMEs say so, and they no longer load from file://.

## In the code:
- shared/three/<version>/, shared/fonts/<family>/<weight>[-italic].css, how-to in shared/README.md.
- Rule for new generations: "Load Three.js and fonts from shared/" in .cursor/skills/add-generation/SKILL.md.
- Check: load each scene with requests to other hosts blocked, and compare document.fonts faces with status "loaded" against a baseline.
