---
name: update-version
description: Raises the site version shown next to the Aivora logo, at most once per branch. Use when asked to update, bump or check the version, and when finishing work on a branch that changes something visitors can see, such as a new generation, a gallery feature or a visible fix.
---

# Update the site version

The version is the `<small>v1.0</small>` next to the logo in `index.html`, written as `v<major>.<minor>`. It is the only place it is stored.

A branch is merged into `main` as one release, so it raises the version once, however many changes it holds. `main` has the last released version.

## 1. Compare with main

```sh
git show origin/main:index.html | grep -oP '<small>\Kv[0-9.]+'   # released
grep -oP '<small>\Kv[0-9.]+' index.html                          # this branch
git diff --stat origin/main                                      # changes, including uncommitted ones
git status --short                                               # new files that are not in the diff
```

`origin/main` is only as recent as the last fetch. Don't fetch, mention it if it looks outdated.

If `main` has no version yet, this branch introduces it: leave the number as it is and stop.

## 2. Choose the new version

Judge the whole branch, not only the latest change, and always count from the version on `main`.

| Branch contains | New version | From v1.4 |
| --- | --- | --- |
| A redesign of the gallery, or a change to what the site is for | Next major, minor back to 0 | v2.0 |
| Anything else visitors can notice: new generations, models or prompts, gallery features, visible fixes, faster loading | Next minor | v1.5 |
| Only things visitors can't notice: READMEs, skills, learnings, comments, refactors | Unchanged | v1.4 |

- The minor number is not a decimal: after v1.9 comes v1.10.
- If several rows apply, use the highest one.
- If the branch already has the right version, change nothing. Raise it again only if the branch has since grown from a minor to a major change.
- Ask before raising the major version. Without an answer, use the next minor.
- If the user names a version, use that one.

## 3. Change it

Edit only the number in `index.html`. The `?v=` on the `og:image` URL is a separate number that makes other sites fetch a new preview image. Leave it alone unless `preview.jpg` itself changed.

Then report the old and new version with the reason in one sentence, or say why it stayed the same. Don't commit, tag or push.
