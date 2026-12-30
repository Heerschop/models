---
title: Desktop row drag starts below the gallery header except prompt titles and summaries
author: Bas
date: 2026-12-30
branch: main
id: l-2dbdc8cd
scope: repo
status: active
src: agent
touches:
  - index.html
---

## Decided
- On desktop, a sideways mouse drag anywhere in `#gallery` below `.gallery-head` moves the linked carousels, including empty section padding and the space beside `summary`. Dragging only on `.card` images was too narrow.
- `.prompt-head` and `summary` stay out of that drag so the Forest/Dragon titles do not scroll the rows and `Read the prompt` still opens on click.
- `.gallery-head` stays out of the row drag. Vertical mouse drag still scrolls the page.

## In the code:
- `index.html`: `canStartCarouselDrag`, `startPageDrag`, `beginCarouselDrag`. `pageDragAllowed` also excludes `.prompt-head`.
