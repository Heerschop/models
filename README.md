# models

Side-by-side comparison of AI coding models. Each model gets the same prompt with no extra instructions; the generated projects are stored and reviewed against each other. Effort is listed with each run.

[![A red dragon flying over water past a rocky cliff, from the Claude Opus 5.6 scene.](preview.jpg)](https://heerschop.github.io/models/)

Open the live gallery at <https://heerschop.github.io/models/>.

Generations live under `generations/<model>/<prompt>/`. Each folder has a `README.md` with the command to serve and open the scene, plus the effort and context usage for that run.

## Gallery

`index.html` shows every generation as a thumbnail and opens the scenes in a viewer. The homepage can be filtered by model and prompt. There is no build step. Serve the repo root, then open <http://localhost:8080>:

```sh
python3 -m http.server 8080
```

### Add a generation

1. Put the scene in `generations/<model>/<prompt>/`. Use relative paths for its files (`./assets/...`, not `/assets/...`), otherwise they won't load on GitHub Pages.
2. Add a 16:9 screenshot named `thumbnail.jpg` to that folder, about 960x540.
3. Add an entry to `generations` in `generations.js`:

```js
{ model: "Grok 4.7", prompt: "dragon", effort: "high", context: "500K", tokens: "~110.9K", conversation: "403 messages, ~95.1K" },
```

Only `model` and `prompt` are required. Set `entry` if the scene's page isn't called `index.html`. For a new prompt, also add it to `prompts` in the same file.

## Dragon usage

| Model | Effort | Context size | Tokens used |
| --- | --- | --- | --- |
| Composer 2.5 | high | 200K | ~26.2K |
| Grok 4.6 | high | 256K | ~126.4K |
| Grok 4.7 | high | 500K | ~110.9K |
| GPT-6 | - | - | - |
| GPT-6.3 Astra | - | - | - |
| Muse Wonder | - | - | - |
| Muse Glimmer 1.5 | - | 131K | - |
| Claude Opus 5.5 | extra high | 1.0M | ~422.2K |
| Claude Opus 5.6 | high | - | - |
| GPT-6.2 Sol | extra high | 475K | ~91.9K |

## Forest usage

| Model | Effort | Context size | Tokens used |
| --- | --- | --- | --- |
| Composer 2.5 | - | 200K | ~26.5K |
| Grok 4.6 | high | 256K | ~117.1K |
| Grok 4.7 | high | 256K | ~152.2K |
| GPT-6 | - | - | - |
| GPT-6.3 Astra | extra high | 258K | ~168.7K |
| Muse Wonder | high | 256K | ~132.1K |
| Muse Glimmer 1.5 | - | 131K | ~92K |
| Claude Opus 5.5 | extra high | 1.0M | ~298.8K |
| Claude Opus 5.6 | extra high | 400K | ~125.2K |
| GPT-6.2 Sol | - | 475K | ~96.5K |

## Dragon prompt

```text
Create a cinematic, fully animated 3D dragon in Three.js, flying through an immersive
environment. Use realistic wing movement, smooth flight physics, detailed textures, dynamic
camera movement, beautiful cinematic lighting and make the scene visually stunning.
```

## Forest prompt

```text
Create a cinematic 3D scene in Three.js featuring a moon stag with glowing antlers moving
through a magical forest. Bring the stag to life with expressive motion, and use lighting
and camerawork to tell a short visual story. Make it visually stunning, with one
unforgettable cinematic moment. The scenery, mood, and choreography are yours to invent.
```
