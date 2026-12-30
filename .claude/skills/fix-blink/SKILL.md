---
name: fix-blink
description: Find and fix black frames (blinks) in a generation's canvas, and prove the fix by measuring the page before and after.
argument-hint: "[path to a generation folder, e.g. generations/Claude Opus 5.5/dragon/run-1]"
disable-model-invocation: true
---

# Fix black blinks in a generation

Target: `$ARGUMENTS`

If the target is empty, probe every generation (at most two at a time, they share one GPU), report which ones blink, and ask which to fix. Otherwise work only on the target.

## The usual cause

Setting a canvas's width or height clears it, even to the same size. If the page draws a frame and then resizes, the browser shows the cleared canvas: one black frame.

The typical trigger is adaptive quality: a slow frame rate makes the page lower its resolution in steps, with one blink per step. The blinks become rarer as the resolution settles and return on reload. A fast machine never takes those steps, so not seeing a blink proves nothing. The probe makes the page believe it runs slowly.

## Steps

1. **Measure first.** Keep an untouched copy to compare with. If the target has uncommitted changes, copy the folder as it is; do not reset it.

   ```sh
   node .claude/skills/fix-blink/scripts/probe.mjs "<folder or .html file>"
   ```

   The page file is not always `index.html`. If the folder has several, pass the file. If the scene only starts after a click or key, look up the control and pass `--click "<selector>"` or `--key Enter`. Run with `--help` for the other options.

2. **Read the result.**
   - `blinks`: short dark runs between lit frames. `resized: true` means a canvas was resized in that frame, which is the usual cause.
   - `resizes`: if this is 0 in the `slow` phase, the page may have no adaptive quality, or needs a longer `--seconds` or a higher `--slow`. Check the code before calling it clean.
   - A blink with `resized: false` has another cause. See below.
   - A fade or cut to black that the film intends can be reported too. Check the timing against the code.

3. **Find the code.** Search for `setSize`, `setPixelRatio`, `.width =` and `.height =`, then follow each one back to its caller in the frame loop. In minified bundles use a short Python script that prints text around each match; grep fails on the very long lines. If the folder has a source and a build script, change the source and rebuild. If only the bundle exists, edit the bundle.

4. **Fix the order.** Keep the adaptive quality; only change when it applies.
   - Move the quality step to before the frame is drawn, and before any update that reads the canvas size.
   - In a `resize` or `ResizeObserver` handler, set a flag and do the resize at the start of the next frame. A separate `requestAnimationFrame` in the handler can run after the draw.
   - If the loop can skip drawing (paused, frame limiter), a resize must also force a draw in that same frame.
   - Skip the resize when the size has not changed.
   - Do not hide it with `preserveDrawingBuffer`, a CSS background or by turning adaptive quality off.

   When replacing text in a bundle, assert that each match occurs exactly once, and run `node --check` on the result.

5. **Measure again.** Run the probe with the same options on the copy and on the fixed version, side by side. The fix holds when the fixed version has 0 blinks and still resizes in the `slow` phase, `errors` has nothing new, and the screenshot (`--shot <file.jpg>`) looks right. If the original never blinked, say that the blink was not reproduced instead of claiming a fix.

6. **Report.** Give the cause, the changed file, and the black frame counts before and after. Mention that a hard refresh may be needed if a bundle kept its file name. Do not commit unless asked.

## When no resize is involved

- **Render target resize:** post-processing buffers or history buffers resized after they were filled, or read before they are filled again.
- **Invalid pixels:** a NaN or infinity in a shader that bloom or temporal blending spreads over the screen. Clamp it at its source.
- **Clear without a draw:** a branch clears the screen and returns early, or drawing waits for a shader that is still compiling.
- **Lost context:** look for `webglcontextlost` and errors in the console.

These need their own diagnosis. Do not apply the resize fix to them.
