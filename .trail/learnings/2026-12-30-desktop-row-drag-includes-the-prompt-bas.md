---
title: Desktop row drag includes the prompt title row but not the summary
author: Bas
date: 2026-12-30
branch: main
id: l-da4910e5
scope: repo
status: active
replaces: l-2dbdc8cd
src: agent
touches:
  - index.html
---

## Decided
- On desktop, a sideways mouse drag anywhere in `#gallery` below `.gallery-head` moves the linked carousels, including empty section padding, the space beside `summary`, and the prompt title row (`.prompt-head`, e.g. Forest / 10 generations).
- `summary` stays out of that drag so `Read the prompt` still opens on click.
- `.gallery-head` stays out of the row drag. Vertical mouse drag still scrolls the page.

## Tried and ruled out
- Leaving `.prompt-head` undraggable: the title row is a wide empty band, and a sideways drag there should move the rows like the rest of the section.

## In the code:
- `index.html`: `canStartCarouselDrag`, `pageDragAllowed`, `startPageDrag`. `.prompt-head` is no longer excluded; `summary` still is.
