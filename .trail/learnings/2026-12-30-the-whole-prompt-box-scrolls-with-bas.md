---
title: "The whole prompt box scrolls, with the copy button floating on top"
author: Bas
date: 2026-12-30
branch: main
cost: { minutes: 1, tokens: 1220 }
id: l-81c25a46
scope: repo
status: active
replaces: l-e0040980
src: agent
touches:
  - index.html
---

## Decided
- The entire prompt box is the scroll area and the scrollbar uses its full height, but 1rem above and below the text always stays clear. Bas wants both: the full box for scrolling and visible, equal padding.
- The copy button floats on top and is not part of the scroll. The padding is an equal 1rem at the top and bottom, and a separate spacer element above the text starts it below the button. The spacer scrolls away with the text. The scrollbar also uses the full height of the box, and the button sits just left of it.

## Tried and ruled out
- Fixed 1rem gaps around a smaller scroll area: the scrollbar no longer used the complete box.
- Padding only inside the scroll area: the text was cut off right at the box edges while scrolling.
- Starting the text level with the button and wrapping only the first line before it: Bas wanted the text fully below the button at the start.
- Starting the scrollbar below the button with a larger top offset: Bas wanted the scrollbar to use the complete box, with equal space at the top and bottom.

## Watch out
- The clear strips cover the text and must stop before the scrollbar, or they hide the ends of it.
- The copy button has a blurred background, so moving it back to the right edge would blur over the scrollbar thumb at the start.

## In the code:
- `index.html`: `.prompt-block pre` has `padding: 1rem` and `max-height: 12rem`, `::-webkit-scrollbar-track` has `margin-block: 0.35rem`, and `--prompt-scrollbar` is the scrollbar width that the button and the clear strips also use to stay beside it. The clear strips are `.prompt-block::before` and `::after`. `.prompt-space` is the spacer, created in `createPromptBlock`.
