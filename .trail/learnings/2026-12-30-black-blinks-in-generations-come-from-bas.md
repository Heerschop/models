---
title: Black blinks in generations come from resizing the canvas after drawing
author: Bas
date: 2026-12-30
branch: more
cost: { minutes: 3, tokens: 59697 }
id: l-27e7e8ef
scope: repo
status: active
src: agent
---

## Decided
- Change the render resolution before drawing a frame, never after. Resizing a WebGL canvas clears it, so a resize after the draw shows one black frame.
- The blinks fade out because adaptive quality lowers the resolution in steps until it settles, and a page load starts it again at full resolution.
- Window resizes set a flag that the next frame handles before drawing, instead of resizing in their own animation frame callback, which ran after the draw.

## Watch out
- Fast machines never trigger the adaptive steps, so the blink does not show there. Feed the page slow frame timestamps to reproduce it.
- Only the Claude Opus 5.6 city is fixed and measured. Other generations need their own check, as the cause may differ.

## In the code:
- `generations/Claude Opus 5.6/city/assets/index-DhuHUnXA.js`: in `frame`, `n.adapt(t)` runs before `n.render(o,s)`, and `this.resized` is handled at the top. The bundle is edited directly because its source is not in this repo.
