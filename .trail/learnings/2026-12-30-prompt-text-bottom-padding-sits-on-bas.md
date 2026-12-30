---
title: "Prompt text bottom padding sits on the block, not the scrolling pre"
author: Bas
date: 2026-12-30
branch: main
id: l-e0040980
scope: repo
status: active
src: agent
touches:
  - index.html
---

## Decided
- Keep a visible gap under the prompt text by putting `padding-bottom` on `.prompt-block`, not on `.prompt-block pre`.
- The pre is the scroll container. Bottom padding on that pre only appears after scrolling to the last line, so overflowing prompts such as City looked flush with the box edge.

## Tried and ruled out
- Leaving `padding: 0 1rem 1rem` on the pre: short prompts looked fine, but City and Unlimited had about 1px under the last visible line.

## Watch out
- If the pre padding-bottom comes back, overflowing prompts will lose the gap again until you scroll to the end.

## In the code:
- `index.html`: `.prompt-block` has `padding-bottom: 1rem`. `.prompt-block pre` uses `padding: 0 1rem` and `max-height: 6lh`.
