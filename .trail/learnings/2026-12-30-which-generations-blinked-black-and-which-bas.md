---
title: "Which generations blinked black, and which dark frames are intended"
author: Bas
date: 2026-12-30
branch: more
cost: { minutes: 1, tokens: 6507 }
id: l-6b125c35
scope: repo
status: active
src: agent
---

## Decided
- All generations were probed. Seven were fixed by applying a pending resolution change before the next draw instead of after the current one, because a resize clears the canvas. Adaptive quality stays on in all of them.
- Window resizes seen through a ResizeObserver only mark the resize as due, because observers run after the frame is drawn. Plain window resize events were left alone: browsers fire them before the frame callback, and they measured clean.
- A page that stops drawing while paused must redraw after a quality step. Otherwise the picture goes black and stays black, because an idle page looks fast and the resolution steps back up.
- In the ghost story mansion the quality step also waits for a running dissolve, because a resize throws away the saved frame the dissolve blends from.

## Watch out
- These dark frames are not blinks: the Claude Opus 5.6 dragon fades in from near black at each camera cut, the Claude Opus 5.6 freedom film fades through black between scenes, and in the Grok 4.7 and Muse Wonder dragons the camera briefly ends up against the dragon.
- The probe calls a paused page inconclusive, since it draws too few frames. Look at the brightness of the resized frames instead.
- The default slowdown does not trigger every page. GPT-6.2 Sol city only steps down below 26 fps, so it needs a slowdown of 3 and the film playing.

## In the code:
- `generations/Claude Opus 5.6/freedom/run-1/index.html`: `film.dirty=true` after `resize()` in `tick`.
- `generations/Claude Opus 5.6/mantion/run-1/index.html`: `br.due`, applied in `Es` when `Qn<=0`.
- `generations/GPT-6.2 Sol/`: `resizeDue` in city, `S.due` in dragon, `_.due` in forest. Bundles are edited directly because their source is not in this repo.
- Probe options: `--click '#play-film' --slow 3` for GPT-6.2 Sol city, `--click '#go-quiet'` for Claude Opus 5.5 freedom, `--click '#begin'` for the mansion.
