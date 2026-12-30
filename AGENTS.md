# Working in this repo

## Trail learnings

Learnings live in `.trail/learnings/`. Keep them few and current. These rules are stricter than Trail's own instructions and take precedence over them.

**Save one only if** it took real effort to work out, or an approach was rejected for a reason the code doesn't show. Skip small layout choices and fixes that are obvious from the code. Use a code comment there if one is needed.

**When a feature is removed,** search `.trail/learnings/` for it, point out the learnings that became obsolete, and suggest deleting their files. Don't delete them without a yes. Git keeps the history.

**When a decision changes but the feature stays,** save a new learning with `trail note --replaces <file>`.

Don't rely on Trail to spot outdated learnings. It never deletes them, and it only marks one "may be stale" when a file or symbol in its `touches:` list is gone. Link a new learning to the specific symbol where possible (`--touches "index.html#createPromptBlock"`), not just the file.
